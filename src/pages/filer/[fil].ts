import type { APIRoute, GetStaticPaths } from 'astro';
import { payloadFetch } from '../../lib/payload-api.mjs';

/*
 * Filer fra CMS'et (samlingen Filer: kataloger som PDF og videoer) bliver kopieret til websitet ved build,
 * så de ligger på websitets egen adresse: /filer/<filnavn>. Links i CMS'et peger derfor på /filer/...
 * Uden PAYLOAD_URL (bygget fra JSON-filerne) laves ingen filer.
 */

type FilDoc = { filename?: string | null; url?: string | null; mimeType?: string | null };

/** Kun kataloger og videoer, og endelsen skal passe til filtypen: Netlify serverer efter endelsen (fx .html som webside). */
const ENDELSER: Record<string, string> = { 'application/pdf': 'pdf', 'video/mp4': 'mp4', 'video/webm': 'webm' };
const tilladt = (d: FilDoc) => {
  const endelse = d.filename?.includes('.') ? d.filename.split('.').pop()!.toLowerCase() : '';
  const ok = Boolean(d.mimeType && ENDELSER[d.mimeType] === endelse);
  if (!ok && d.filename) console.warn(`Filen "${d.filename}" (${d.mimeType ?? 'ukendt type'}) springes over: kun .pdf, .mp4 og .webm med den rigtige filtype`);
  return ok;
};

export const getStaticPaths = (async () => {
  const base = process.env.PAYLOAD_URL?.replace(/\/$/, '');
  if (!base) return [];
  let docs: FilDoc[] = [];
  try {
    const res = await payloadFetch(`${base}/api/filer?limit=0&depth=0&pagination=false`);
    if (!res.ok) throw new Error(`Payload svarede ${res.status}`);
    docs = (await res.json()).docs ?? [];
  } catch (err) {
    console.warn(`Filer fra Payload kunne ikke hentes (${(err as Error).message}): fortsætter uden`);
    return [];
  }
  return docs
    .filter((d) => d.filename && d.url && tilladt(d))
    .map((d) => ({ params: { fil: d.filename! }, props: { url: new URL(d.url!, base).toString(), type: d.mimeType! } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const { url, type } = props as { url: string; type: string };
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Kunne ikke hente filen ${url} fra Payload (${res.status})`);
  return new Response(await res.arrayBuffer(), { headers: { 'Content-Type': type } });
};
