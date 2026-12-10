import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Loader, LoaderContext } from 'astro/loaders';
import { glob } from 'astro/loaders';
import { replaceTokens, toTekster, type Tekster } from './faste-tekster';
import { fillTaggedProducts } from './produkt-tags';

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

async function getJson(url: string) {
  const res = await fetch(url);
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
    if (type === 'cases') {
      rest.items = picked.map((c: Obj, i: number) => ({ title: c.title || c.customer, text: c.text ?? '', href: c.href || '#', image: c.image, size: CASE_SIZES[i % 4] }));
    } else {
      rest.items = picked.map((c: Obj) => ({
        customer: c.customer,
        result: c.result || undefined,
        hoverText: c.text || undefined,
        href: c.href || undefined,
        linkLabel: c.linkLabel || undefined,
        image: c.image,
      }));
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
      const inner = isDoc(b.sektion) ? b.sektion.sektion?.[0] : undefined;
      if (!inner) {
        logger.warn(`${where}: en genbrugelig sektion findes ikke eller er ikke udgivet, og er sprunget over`);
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
  const entries: { id: string; doc: Record<string, unknown> }[] =
    kind === 'sider'
      ? (await getJson(`${url}/api/sider?limit=0&depth=3&pagination=false`)).docs.map((doc: Obj) => ({ id: String(doc.slug), doc: expandPage(doc, logger) }))
      : [
          {
            id: 'site',
            doc: expandStaff(
              await getJson(`${url}/api/globals/site?depth=2`),
              (await getJsonOr(`${url}/api/medarbejdere?limit=0&depth=1&pagination=false`, { docs: [] as Obj[] }, ctx)).docs,
            ),
          },
        ];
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

  const parsed: { id: string; data: Record<string, unknown>; filePath: string; digest: string }[] = [];
  const converted = entries.map(({ id, doc }) => {
    const where = kind === 'sider' ? `Siden "${String(doc.url ?? id)}"` : 'Site';
    return { id, doc, raw: replaceTokens(convert(doc) as Record<string, unknown>, tekster, where) };
  });
  const allPages = kind === 'sider' ? converted.map((c) => c.raw) : [];
  for (const { id, doc, raw: converted1 } of converted) {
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
    // Samme filsti som JSON-filen havde, så billedstierne løses ens.
    const filePath = path.posix.join(base.replace(/^\.\//, ''), `${id}.json`);
    parsed.push({ id, data: raw, filePath, digest: generateDigest(JSON.stringify(raw)) });
  }
  await Promise.all(downloads);

  store.clear();
  for (const { id, data, filePath, digest } of parsed) {
    let valid;
    try {
      valid = await parseData({ id, data, filePath: path.join(root, filePath) });
    } catch (err) {
      // Gør fejlen let at finde: hvilken side i CMS'et, og hvad der mangler.
      throw new Error(`Siden "${String(data.url ?? id)}" fra Payload kan ikke bygges. Ret den i CMS'et og offentliggør igen.\n${(err as Error).message}`);
    }
    store.set({ id, data: valid, filePath, digest });
  }
  logger.info(`Hentede ${parsed.length} ${kind === 'sider' ? 'sider' : 'Site'} fra Payload`);
}
