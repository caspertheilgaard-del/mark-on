import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Loader, LoaderContext } from 'astro/loaders';
import { glob } from 'astro/loaders';
import { replaceTokens, toTekster, type Tekster } from './faste-tekster';
import { fillTaggedProducts } from './produkt-tags';
import { checkPreviewKey, isDraftBuild, payloadFetch } from './payload-api.mjs';

/*
 * Henter indholdet fra Payload CMS ved build og giver det til Astro i præcis samme form som
 * JSON-filerne i src/content/. zod-skemaet i content.config.ts tjekker det bagefter som før.
 *
 * - PAYLOAD_URL sat (fx https://markon-cms.netlify.app): siderne og Site hentes fra Payload.
 * - PAYLOAD_URL ikke sat: JSON-filerne i src/content/ bruges, som før CMS'et.
 *
 * Billeder: findes filen allerede i src/assets/images med samme navn og størrelse, bruges den
 * (så stier og optimerede billeder er de samme som før). Ellers hentes den fra Payload til
 * src/assets/cms/ (ignoreres af git).
 *
 * Samlingerne i CMS'et foldes ud her, så komponenterne får samme form som før:
 * - "Genbrugelig sektion" -> sektionen fra Genbrugelige sektioner (kun udgivne).
 * - Cases fra samlingen -> felterne i Case-mosaik, Case-bånd og Case-gitter.
 * - FAQ: egne spørgsmål, derefter de valgte fra biblioteket.
 * - Team: valgte medarbejdere først; Site → staff: grupperne får medarbejderne med samme gruppe.
 * - Produktlister med et tag -> produktsiderne med tagget (src/lib/produkt-tags.ts).
 * - Faste tekster: {navn} -> værdi i alle tekster (src/lib/faste-tekster.ts), også fra JSON-filerne.
 *
 * Fokuspunkt: har et billede i Medier et fokuspunkt, der ikke er midten (50/50), og er feltet
 * "Billedudsnit" (position) tomt, får billedfeltet position "X% Y%" (object-position ved beskæring).
 * Filer (PDF og video fra samlingen Filer) bliver til /filer/<filnavn>; src/pages/filer/ henter dem ved build.
 *
 * Preview (PAYLOAD_DRAFTS=true, Netlify-sitet markon-preview): alt hentes med draft=true og API-nøglen
 * (src/lib/payload-api.mjs), så kladder og sider, der aldrig er udgivet, kommer med. Kladder er ikke tjekket
 * for påkrævede felter, så en side eller sektion, der ikke passer til skemaet, springes over med en advarsel,
 * i stedet for at preview-buildet stopper. Site falder tilbage til den udgivne udgave. I produktion stopper
 * en fejl stadig buildet.
 */

type Kind = 'sider' | 'site';

const KEEP_EMPTY = new Set(['body', 'blocks']); // påkrævede lister, der godt må være tomme
const HERO_MEDIA_KINDS: Record<string, string> = { heroImage: 'image', heroSwap: 'swap', heroCollage: 'collage', heroPair: 'pair', heroVideo: 'video' };
// overside, autoBrodkrummer og flytteLog bruges kun i CMS'et (URL og brødkrummer er allerede udregnet).
const DROP_KEYS = new Set(['id', 'blockName', 'blockType', 'createdAt', 'updatedAt', '_status', 'titel', 'slug', 'globalType', 'overside', 'autoBrodkrummer', 'flytteLog']);

type MediaDoc = { filename: string; mimeType: string; url: string; filesize?: number; focalX?: number | null; focalY?: number | null };
const isMediaDoc = (v: unknown): v is MediaDoc =>
  !!v && typeof v === 'object' && typeof (v as MediaDoc).filename === 'string' && typeof (v as MediaDoc).mimeType === 'string';
const isImageDoc = (v: unknown): v is MediaDoc => isMediaDoc(v) && v.mimeType.startsWith('image/');

/** Fokuspunktet som object-position, når det ikke er midten. Ellers undefined (uændret output). */
export function focalPosition(m: MediaDoc): string | undefined {
  const x = typeof m.focalX === 'number' ? m.focalX : 50;
  const y = typeof m.focalY === 'number' ? m.focalY : 50;
  if (x === 50 && y === 50) return undefined;
  const pct = (n: number) => `${Math.round(Math.min(100, Math.max(0, n)) * 10) / 10}%`;
  return `${pct(x)} ${pct(y)}`;
}

export function payloadLoader(kind: Kind, base: string): Loader {
  return {
    name: `payload-${kind}`,
    load: async (ctx) => {
      const url = process.env.PAYLOAD_URL?.replace(/\/$/, '');
      if (!url) {
        ctx.logger.info(`PAYLOAD_URL er ikke sat: bruger JSON-filerne i ${base}`);
        return loadFromJson(ctx, kind, base);
      }
      await loadFromPayload(ctx, kind, base, url);
    },
  };
}

type Obj = Record<string, any>;

/** Faste tekster og produktlister med tags, når der bygges fra JSON-filerne. Uden nogen af dem er det præcis den gamle glob-loader. */
async function loadFromJson(ctx: LoaderContext, kind: Kind, base: string) {
  const root = fileURLToPath(ctx.config.root);
  const file = path.join(root, 'src/content/faste-tekster.json');
  const tekster = fs.existsSync(file) ? toTekster(JSON.parse(fs.readFileSync(file, 'utf8')).tekster) : {};

  // Alle sider (til produktlister med tags), med faste tekster sat ind.
  let pages: Obj[] = [];
  let usesTags = false;
  if (kind === 'sider') {
    const dir = path.join(root, base);
    pages = fs
      .readdirSync(dir)
      .filter((f) => f.endsWith('.json'))
      .map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) as Obj);
    usesTags = pages.some((p) => (p.blocks ?? []).some((b: Obj) => b && ('tag' in b || 'maxAntal' in b)));
    pages = pages.map((p) => replaceTokens(p, tekster, `Siden "${p.url}"`));
  }
  if (!Object.keys(tekster).length && !usesTags) return glob({ pattern: '**/*.json', base }).load(ctx);

  // Indholdet afhænger nu også af andre filer: tag dem med i fingeraftrykket, så ændringer slår igennem.
  const extra = JSON.stringify(tekster) + (usesTags ? JSON.stringify(pages.map((p) => [p.url, p.tags, p.seo, p.blocks?.[0]])) : '');
  const wrapped: LoaderContext = {
    ...ctx,
    generateDigest: (data) => ctx.generateDigest(typeof data === 'string' ? data + extra : { ...data, __extra: extra }),
    parseData: async (props) => {
      let data = props.data as Obj;
      const where = kind === 'sider' ? `Siden "${String(data.url ?? props.id)}"` : 'Site';
      data = replaceTokens(data, tekster, where);
      if (kind === 'sider') data = fillTaggedProducts(data, pages);
      return ctx.parseData({ ...props, data } as never);
    },
  } as LoaderContext;
  return glob({ pattern: '**/*.json', base }).load(wrapped);
}

/** draft=false: altid det udgivne, uden nøgle (preview falder tilbage til det for Site). */
async function getJson(url: string, draft = true) {
  const res = draft ? await payloadFetch(url) : await fetch(url);
  if (!res.ok) throw new Error(`Payload svarede ${res.status} på ${url}`);
  return res.json();
}

/** Til nyere samlinger: findes de ikke endnu i CMS'et (fx før migrationen er kørt), bygges der uden dem. */
async function getJsonOr<T>(url: string, fallback: T, ctx: LoaderContext): Promise<T> {
  try {
    return await getJson(url);
  } catch (err) {
    ctx.logger.warn(`${(err as Error).message}: fortsætter uden`);
    return fallback;
  }
}

const isDoc = (v: unknown): v is Obj => !!v && typeof v === 'object' && !Array.isArray(v);
const CASE_SIZES = ['large', 'small', 'small', 'wide'];

/** Valg fra samlingerne (rå Payload-form) -> de felter, sektionen ellers har skrevet direkte. */
function expandBlock(b: Obj, logger: LoaderContext['logger'], where: string): Obj | undefined {
  const type = b.blockType;
  if (type === 'cases' || type === 'caseList') {
    const { fraSamling, ...rest } = b;
    const picked = (fraSamling ?? []).filter(isDoc);
    if (!picked.length) return rest;
    // Først cases fra samlingen, så dem, der er skrevet direkte (så casene kan flyttes til samlingen én ad gangen).
    const direkte = rest.items ?? [];
    if (type === 'cases') {
      rest.items = [...picked.map((c: Obj, i: number) => ({ title: c.title || c.customer, text: c.text ?? '', href: c.href || '#', image: c.image, size: CASE_SIZES[i % 4] })), ...direkte];
    } else {
      rest.items = [...picked.map((c: Obj) => ({
        customer: c.customer,
        result: c.result || undefined,
        hoverText: c.text || undefined,
        href: c.href || undefined,
        linkLabel: c.linkLabel || undefined,
        image: c.image,
      })), ...direkte];
    }
    return rest;
  }
  if (type === 'case') {
    const { fraSamling, ...rest } = b;
    if (!isDoc(fraSamling)) return rest;
    return { ...rest, title: fraSamling.title || fraSamling.customer, href: fraSamling.href || '#', linkLabel: fraSamling.linkLabel || 'Se casen', image: fraSamling.image };
  }
  if (type === 'faq') {
    const { fraBibliotek, ...rest } = b;
    const picked = (fraBibliotek ?? []).filter(isDoc).map((q: Obj) => ({ question: q.question, answer: q.answer ?? [] }));
    if (picked.length) rest.items = [...(rest.items ?? []), ...picked];
    return rest;
  }
  if (type === 'team') {
    const { fraMedarbejdere, ...rest } = b;
    const picked = (fraMedarbejdere ?? []).filter(isDoc).map((m: Obj) => {
      const mail = m.email?.trim();
      const tel = m.phone?.number?.trim();
      return {
        photo: m.photo?.src ? m.photo : { alt: `Portræt af ${m.name}`, placeholder: `[FOTO: ${String(m.name).toUpperCase()}]` },
        name: m.name,
        role: m.role ?? '',
        link: mail ? { label: mail, href: `mailto:${mail}` } : tel ? { label: tel, href: `tel:+45${tel.replace(/\D/g, '')}` } : { label: 'Kontakt', href: '/kontakt/' },
      };
    });
    if (picked.length) rest.members = [...picked, ...(rest.members ?? [])];
    return rest;
  }
  if (type === 'carousel' || type === 'products') {
    // Tagget som slug; loaderen fylder listen, når alle sider er hentet.
    const tag = isDoc(b.tag) ? b.tag.slug : undefined;
    if (b.tag && !tag) logger.warn(`${where}: tagget i en produktliste findes ikke (længere)`);
    return { ...b, tag };
  }
  return b;
}

function expandPage(doc: Obj, logger: LoaderContext['logger']): Obj {
  const where = `Siden "${doc.url}"`;
  const blocks: Obj[] = [];
  for (const b of doc.blocks ?? []) {
    let block = b;
    if (b?.blockType === 'genbrugelig') {
      // Kun udgivne sektioner kan læses offentligt; ellers er relationen bare et id (eller tom).
      // I preview er relationen den seneste kladde (draft=true).
      const inner = isDoc(b.sektion) ? b.sektion.sektion?.[0] : undefined;
      if (!inner) {
        logger.warn(`${where}: en genbrugelig sektion findes ikke${isDraftBuild() ? ' eller er tom' : ' eller er ikke udgivet'}, og er sprunget over`);
        continue;
      }
      block = inner;
    }
    const e = expandBlock(block, logger, where);
    if (e) blocks.push(e);
  }
  const tags = (doc.tags ?? []).filter(isDoc).map((t: Obj) => t.slug);
  return { ...doc, blocks, tags };
}

/** Site → staff: grupperne i Sites rækkefølge med medarbejderne fra samlingen (samme gruppe-navn). */
function expandStaff(site: Obj, people: Obj[]): Obj {
  if (!people.length) return site;
  const key = (s: unknown) => String(s ?? '').trim().toLowerCase();
  const sorted = [...people].sort(
    (a, z) => (a.raekkefoelge ?? 100) - (z.raekkefoelge ?? 100) || String(a.name).localeCompare(String(z.name), 'da'),
  );
  const toPerson = (m: Obj) => ({ name: m.name, role: m.role, photo: m.photo?.src ? m.photo : undefined, phone: m.phone, email: m.email });
  const groups: Obj[] = (site.staff ?? []).map((g: Obj) => {
    const mine = sorted.filter((m) => key(m.gruppe) === key(g.title));
    return mine.length ? { ...g, people: mine.map(toPerson) } : g;
  });
  const known = new Set(groups.map((g) => key(g.title)));
  for (const m of sorted) {
    if (known.has(key(m.gruppe))) continue;
    known.add(key(m.gruppe));
    groups.push({ title: m.gruppe, people: sorted.filter((x) => key(x.gruppe) === key(m.gruppe)).map(toPerson) });
  }
  return { ...site, staff: groups };
}

async function loadFromPayload(ctx: LoaderContext, kind: Kind, base: string, url: string) {
  const { store, parseData, generateDigest, config, logger } = ctx;
  const root = fileURLToPath(config.root);
  const downloads: Promise<void>[] = [];

  // depth=3: side -> genbrugelig sektion -> case -> billede
  const preview = isDraftBuild();
  await checkPreviewKey(url);
  const people = async () => (await getJsonOr(`${url}/api/medarbejdere?limit=0&depth=1&pagination=false`, { docs: [] as Obj[] }, ctx)).docs;
  // Billeder, der er lavet eller ændret med AI (feltet "AI" i Medier), så websitet kan mærke dem (src/lib/ai.ts).
  const aiBilleder = async () =>
    ((await getJsonOr(`${url}/api/medier?limit=0&depth=0&pagination=false&where[ai][in]=lavet,aendret`, { docs: [] as Obj[] }, ctx)).docs as Obj[])
      .filter((m) => typeof m.filename === 'string' && (m.ai === 'lavet' || m.ai === 'aendret'))
      .map((m) => ({ fil: m.filename as string, type: m.ai as 'lavet' | 'aendret' }));
  const fetchSite = async (draft = true) => ({
    ...expandStaff(await getJson(`${url}/api/globals/site?depth=2`, draft), await people()),
    aiBilleder: await aiBilleder(),
  });
  const entries: { id: string; doc: Record<string, unknown> }[] =
    kind === 'sider'
      ? (await getJson(`${url}/api/sider?limit=0&depth=3&pagination=false`)).docs.flatMap((doc: Obj) => {
          // Kladder uden URL eller id kan ikke blive til en side (kun i preview).
          if (preview && (!doc.slug || !doc.url)) {
            logger.warn(`Preview: kladden "${doc.titel ?? doc.id}" har ingen URL og er sprunget over`);
            return [];
          }
          return [{ id: String(doc.slug), doc: expandPage(doc, logger) }];
        })
      : [{ id: 'site', doc: await fetchSite() }];
  if (preview) logger.info(`Preview: henter kladder fra Payload (${kind === 'sider' ? `${entries.length} sider` : 'Site'})`);
  const tekster: Tekster = toTekster((await getJsonOr(`${url}/api/globals/faste-tekster?depth=0`, {} as Obj, ctx)).tekster);

  // Et billede fra Payload -> en sti relativt til den "virtuelle" JSON-fil i src/content/<x>/
  const mediaPath = (m: MediaDoc): string => {
    const original = path.join(root, 'src/assets/images', m.filename);
    if (fs.existsSync(original) && (m.filesize == null || fs.statSync(original).size === m.filesize)) {
      return `../../assets/images/${m.filename}`;
    }
    const target = path.join(root, 'src/assets/cms', m.filename);
    if (!fs.existsSync(target) || (m.filesize != null && fs.statSync(target).size !== m.filesize)) {
      downloads.push(
        (async () => {
          const res = await fetch(new URL(m.url, url));
          if (!res.ok) throw new Error(`Kunne ikke hente billedet ${m.filename} (${res.status})`);
          fs.mkdirSync(path.dirname(target), { recursive: true });
          fs.writeFileSync(target, Buffer.from(await res.arrayBuffer()));
        })(),
      );
    }
    return `../../assets/cms/${m.filename}`;
  };

  const convert = (value: unknown, key = ''): unknown => {
    if (value === null || value === undefined) return undefined;
    if (isMediaDoc(value)) return isImageDoc(value) ? mediaPath(value) : `/filer/${encodeURIComponent(value.filename)}`;
    if (Array.isArray(value)) {
      // Toppens billede: én Payload-blok -> media: { kind, ... }
      if (key === 'media' && value[0]?.blockType) {
        const { blockType, ...rest } = value[0];
        return { kind: HERO_MEDIA_KINDS[blockType] ?? blockType, ...(convert(rest) as object) };
      }
      const items = value
        .map((item) => {
          if (item && typeof item === 'object' && !Array.isArray(item)) {
            const keys = Object.keys(item).filter((k) => k !== 'id');
            if (keys.length === 1 && keys[0] === 'linje') return item.linje ?? '';
            if (keys.length === 1 && keys[0] === 'billede') return convert(item.billede);
          }
          return convert(item);
        })
        .filter((v) => v !== undefined);
      return items.length || KEEP_EMPTY.has(key) ? items : undefined;
    }
    if (typeof value === 'object') {
      const obj = value as Record<string, unknown>;
      // Et tomt billedfelt (intet billede, ingen alt-tekst, ingen pladsholder) = ikke udfyldt
      if ('src' in obj && 'alt' in obj && 'background' in obj && obj.src == null && obj.alt == null && obj.placeholder == null) return undefined;
      const out: Record<string, unknown> = {};
      if (typeof obj.blockType === 'string') out.type = obj.blockType;

      for (const [k, v] of Object.entries(obj)) {
        if (DROP_KEYS.has(k)) continue;
        const c = convert(v, k);
        if (c !== undefined) out[k] = c;
      }
      // Billedfelt uden eget udsnit: brug billedets fokuspunkt fra Medier.
      if (isImageDoc(obj.src) && !(typeof obj.position === 'string' && obj.position.trim())) {
        const pos = focalPosition(obj.src);
        if (pos) out.position = pos;
      }
      return Object.keys(out).length ? out : undefined;
    }
    return value;
  };

  /** I preview springes en side, der ikke kan laves om, over med en advarsel. I produktion stopper fejlen buildet som før. */
  const orSkip = <T,>(where: string, fn: () => T): T | undefined => {
    if (!preview) return fn();
    try {
      return fn();
    } catch (err) {
      logger.warn(`Preview: ${where} er sprunget over: ${firstLine(err)}`);
      return undefined;
    }
  };

  const toRaw = (id: string, doc: Record<string, unknown>) => {
    const where = kind === 'sider' ? `Siden "${String(doc.url ?? id)}"` : 'Site';
    return orSkip(where, () => replaceTokens(convert(doc) as Record<string, unknown>, tekster, where));
  };
  const converted = entries.flatMap(({ id, doc }) => {
    const raw = toRaw(id, doc);
    return raw ? [{ id, doc, raw }] : [];
  });
  const allPages = kind === 'sider' ? converted.map((c) => c.raw) : [];

  /** Den endelige form til zod: produktlister med tags, standarder for SEO. */
  const finish = (id: string, doc: Record<string, unknown>, converted1: Record<string, unknown>) => {
    const raw = (kind === 'sider' ? fillTaggedProducts(converted1, allPages) : converted1) as Record<string, unknown>;
    if (kind === 'site' && raw.seo && typeof raw.seo === 'object') {
      // Tomme felter i Site → SEO: lad zod-standarderne (fx siteName "MarkOn") gælde.
      const seo = Object.fromEntries(Object.entries(raw.seo as Record<string, unknown>).filter(([, v]) => !(typeof v === 'string' && !v.trim())));
      if (Object.keys(seo).length) raw.seo = seo;
      else delete raw.seo;
    }
    if (kind === 'sider') {
      // Sider udgivet uden SEO-felter (før de blev påkrævet i CMS'et) bygges stadig.
      const seo = (raw.seo ?? {}) as Record<string, unknown>;
      raw.seo = { ...seo, title: seo.title || `${String(doc.titel ?? id)} | MarkOn`, description: seo.description ?? '' };
    }
    return raw;
  };

  // Samme filsti som JSON-filen havde, så billedstierne løses ens.
  const fileOf = (id: string) => path.posix.join(base.replace(/^\.\//, ''), `${id}.json`);
  const parsed: { id: string; data: Record<string, unknown>; filePath: string; digest: string }[] = [];
  for (const { id, doc, raw: converted1 } of converted) {
    const where = kind === 'sider' ? `Siden "${String(doc.url ?? id)}"` : 'Site';
    const raw = orSkip(where, () => finish(id, doc, converted1));
    if (!raw) continue;
    parsed.push({ id, data: raw, filePath: fileOf(id), digest: generateDigest(JSON.stringify(raw)) });
  }
  await settle(downloads, preview, logger);

  const tryParse = async (id: string, data: Record<string, unknown>, filePath: string) => {
    try {
      return await parseData({ id, data, filePath: path.join(root, filePath) });
    } catch {
      return undefined;
    }
  };

  /**
   * Kun i preview: en side, der ikke passer til skemaet (en kladde, der ikke er færdig). Sektioner, der ikke passer,
   * springes over; passer siden heller ikke uden sektioner, springes hele siden over. Site: den udgivne udgave.
   */
  const parseLenient = async (id: string, data: Record<string, unknown>, filePath: string, err: unknown) => {
    if (kind === 'site') {
      logger.warn(`Preview: kladden af Site passer ikke til websitet, så den udgivne Site bruges: ${firstLine(err)}`);
      const pub = await fetchSite(false);
      const raw = toRaw(id, pub);
      return raw ? parseData({ id, data: finish(id, pub, raw), filePath: path.join(root, filePath) }) : undefined;
    }
    const where = `Siden "${String(data.url ?? id)}"`;
    const blocks = Array.isArray(data.blocks) ? (data.blocks as Obj[]) : [];
    if (blocks.length && (await tryParse(id, { ...data, blocks: [] }, filePath))) {
      const keep: Obj[] = [];
      for (const [i, b] of blocks.entries()) {
        if (await tryParse(id, { ...data, blocks: [b] }, filePath)) keep.push(b);
        else logger.warn(`Preview: ${where}, sektion ${i + 1} (${String(b?.type ?? 'ukendt')}) er ikke færdig og er sprunget over`);
      }
      const valid = await tryParse(id, { ...data, blocks: keep }, filePath);
      if (valid) return valid;
    }
    logger.warn(`Preview: ${where} er ikke færdig og er sprunget over: ${firstLine(err)}`);
    return undefined;
  };

  store.clear();
  let count = 0;
  for (const { id, data, filePath, digest } of parsed) {
    let valid;
    try {
      valid = await parseData({ id, data, filePath: path.join(root, filePath) });
    } catch (err) {
      if (preview) {
        valid = await parseLenient(id, data, filePath, err);
        if (!valid) continue;
      } else {
        // Gør fejlen let at finde: hvilken side i CMS'et, og hvad der mangler.
        throw new Error(`Siden "${String(data.url ?? id)}" fra Payload kan ikke bygges. Ret den i CMS'et og offentliggør igen.\n${(err as Error).message}`);
      }
    }
    store.set({ id, data: valid, filePath, digest });
    count++;
  }
  logger.info(`Hentede ${count} ${kind === 'sider' ? 'sider' : 'Site'} fra Payload${preview ? ' (preview med kladder)' : ''}`);
}

const firstLine = (err: unknown) => String((err as Error)?.message ?? err).split('\n').find((l) => l.trim()) ?? '';

/** Billeder fra Payload. I preview stopper et billede, der ikke kan hentes, ikke buildet (siden springes så over ved tjekket). */
async function settle(downloads: Promise<void>[], preview: boolean, logger: LoaderContext['logger']) {
  if (!preview) {
    await Promise.all(downloads);
    return;
  }
  for (const r of await Promise.allSettled(downloads)) {
    if (r.status === 'rejected') logger.warn(`Preview: ${firstLine(r.reason)}`);
  }
}
