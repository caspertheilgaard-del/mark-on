import { getEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';

/*
 * Billeder lavet eller ændret med AI (feltet "AI" i Medier) får EU's standardikon på websitet (AI-forordningen,
 * artikel 50): "AI" (lavet med AI) eller "AI MODIFICERET" (ændret med AI). Listen kommer fra Site (aiBilleder),
 * som payload-loader henter. Et billede genkendes på filnavnet: Astro giver det navnet <navn>.<hash>.<endelse>.
 */
export type AiType = 'lavet' | 'aendret';

let cache: Promise<Map<string, AiType>> | undefined;
const uden = (f: string) => f.replace(/\.[a-z0-9]+$/i, '').toLowerCase();

export function aiBilleder(): Promise<Map<string, AiType>> {
  cache ??= getEntry('site', 'site').then((s) => new Map((s?.data.aiBilleder ?? []).map((b) => [uden(b.fil), b.type] as const)));
  return cache;
}

/** Navnet uden mappe, forespørgsel, hash og endelse, fx "/_astro/lampe.Bx1_aZ9q.avif" -> "lampe". */
export function billedNavn(src: ImageMetadata | string): string {
  const s = typeof src === 'string' ? src : src.src;
  const fil = decodeURIComponent(s.split('?')[0].split('/').pop() ?? '');
  const dele = fil.split('.');
  if (dele.length >= 3) dele.splice(-2, 1); // hash
  return uden(dele.join('.'));
}

export async function aiType(src: ImageMetadata | string | undefined): Promise<AiType | undefined> {
  if (!src) return undefined;
  return (await aiBilleder()).get(billedNavn(src));
}

/** Flere billeder (skiftende billeder): "lavet", hvis ét er lavet med AI, ellers "aendret", hvis ét er ændret. */
export async function aiTypeForAlle(srcs: (ImageMetadata | string | undefined)[]): Promise<AiType | undefined> {
  const typer = await Promise.all(srcs.map(aiType));
  return typer.includes('lavet') ? 'lavet' : typer.includes('aendret') ? 'aendret' : undefined;
}
