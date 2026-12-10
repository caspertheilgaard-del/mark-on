import { APIError, type PayloadRequest } from 'payload'

/*
 * Faste tekster: {navn} i en tekst erstattes med værdien fra globalen "Faste tekster", når websitet
 * bygges (src/lib/payload-loader.ts gør det samme for JSON-filerne). Kun krøllede parenteser med et
 * navn af små bogstaver, tal og bindestreger tæller, så pladsholdere som [ANTAL] aldrig rammes.
 * Samme mønster som TOKEN_RE i src/lib/faste-tekster.ts (Astro).
 */
export const TOKEN_RE = /\{([a-z][a-z0-9_-]*)\}/g
export const NAME_RE = /^[a-z][a-z0-9_-]*$/

const SKIP_KEYS = new Set(['id', 'blockType', 'blockName', '_status', 'createdAt', 'updatedAt'])

/** Alle {navne} i tekstfelterne. */
export function findTokens(value: unknown, out = new Set<string>()): Set<string> {
  if (typeof value === 'string') for (const m of value.matchAll(TOKEN_RE)) out.add(m[1])
  else if (Array.isArray(value)) value.forEach((v) => findTokens(v, out))
  else if (value && typeof value === 'object')
    for (const [k, v] of Object.entries(value)) if (!SKIP_KEYS.has(k)) findTokens(v, out)
  return out
}

export async function knownNames(req: PayloadRequest): Promise<string[]> {
  const g = (await req.payload.findGlobal({ slug: 'faste-tekster' as never, depth: 0, req, overrideAccess: true })) as {
    tekster?: { navn?: string | null }[] | null
  }
  return (g.tekster ?? []).map((t) => t.navn ?? '').filter(Boolean)
}

/**
 * beforeChange: en side (eller Site) kan ikke udgives med {navne}, der ikke findes i Faste tekster.
 * Kladder må gerne, så man kan skrive teksten, før navnet er oprettet.
 */
export const tjekFasteTekster = async ({ data, req }: { data: Record<string, unknown>; req: PayloadRequest }) => {
  if (data?._status !== 'published') return data
  const used = findTokens(data)
  if (!used.size) return data
  const known = new Set(await knownNames(req))
  const unknown = [...used].filter((n) => !known.has(n))
  if (unknown.length) {
    const list = unknown.map((n) => `{${n}}`).join(', ')
    throw new APIError(
      `${list} findes ikke i Faste tekster. Opret ${unknown.length === 1 ? 'navnet' : 'navnene'} under Indhold → Faste tekster, eller ret teksten.`,
      400,
      null,
      true,
    )
  }
  return data
}
