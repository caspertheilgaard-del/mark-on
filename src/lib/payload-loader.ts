import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Loader, LoaderContext } from 'astro/loaders';
import { glob } from 'astro/loaders';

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
 */

type Kind = 'sider' | 'site';

const KEEP_EMPTY = new Set(['body', 'blocks']); // påkrævede lister, der godt må være tomme
const HERO_MEDIA_KINDS: Record<string, string> = { heroImage: 'image', heroSwap: 'swap', heroCollage: 'collage', heroPair: 'pair' };
const DROP_KEYS = new Set(['id', 'blockName', 'blockType', 'createdAt', 'updatedAt', '_status', 'titel', 'slug', 'globalType']);

type MediaDoc = { filename: string; mimeType: string; url: string; filesize?: number };
const isMediaDoc = (v: unknown): v is MediaDoc =>
  !!v && typeof v === 'object' && typeof (v as MediaDoc).filename === 'string' && typeof (v as MediaDoc).mimeType === 'string';

export function payloadLoader(kind: Kind, base: string): Loader {
  return {
    name: `payload-${kind}`,
    load: async (ctx) => {
      const url = process.env.PAYLOAD_URL?.replace(/\/$/, '');
      if (!url) {
        ctx.logger.info(`PAYLOAD_URL er ikke sat: bruger JSON-filerne i ${base}`);
        return glob({ pattern: '**/*.json', base }).load(ctx);
      }
      await loadFromPayload(ctx, kind, base, url);
    },
  };
}

async function getJson(url: string) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Payload svarede ${res.status} på ${url}`);
  return res.json();
}

async function loadFromPayload(ctx: LoaderContext, kind: Kind, base: string, url: string) {
  const { store, parseData, generateDigest, config, logger } = ctx;
  const root = fileURLToPath(config.root);
  const downloads: Promise<void>[] = [];

  const entries: { id: string; doc: Record<string, unknown> }[] =
    kind === 'sider'
      ? (await getJson(`${url}/api/sider?limit=0&depth=2&pagination=false`)).docs.map((doc: Record<string, unknown>) => ({ id: String(doc.slug), doc }))
      : [{ id: 'site', doc: await getJson(`${url}/api/globals/site?depth=2`) }];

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
    if (isMediaDoc(value)) return mediaPath(value);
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
      return Object.keys(out).length ? out : undefined;
    }
    return value;
  };

  const parsed: { id: string; data: Record<string, unknown>; filePath: string; digest: string }[] = [];
  for (const { id, doc } of entries) {
    const raw = convert(doc) as Record<string, unknown>;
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
