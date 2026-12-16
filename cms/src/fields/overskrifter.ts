/*
 * Overskriftsniveauer pr. sektion (blok). Standardniveauerne er dem, komponenterne i
 * src/components/blocks/ bruger, når der ikke er valgt noget i CMS'et (`headingLevel ?? 'h2'` osv.).
 * Bruges både af valideringen ved udgivelse (kun én H1 pr. side) og af SEO-tjekket i admin,
 * så filen må ikke importere noget fra serveren.
 */

export const LEVELS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const
export type Level = (typeof LEVELS)[number]

/** heading = sektionens overskrift, sub = overskrifterne i kort, punkter og FAQ. Mangler en nøgle, har blokken ikke den slags overskrift. */
export const DEFAULT_LEVELS: Record<string, { heading?: Level; sub?: Level }> = {
  hero: { heading: 'h1' },
  cards: { heading: 'h2', sub: 'h3' },
  tiles: { heading: 'h2', sub: 'h3' },
  band: { heading: 'h2' },
  categories: { heading: 'h2', sub: 'h3' },
  logos: {},
  cases: { heading: 'h2' },
  quote: {},
  case: {},
  caseList: { heading: 'h2' },
  features: { heading: 'h2', sub: 'h3' },
  productGroups: { heading: 'h2', sub: 'h3' },
  products: { heading: 'h2', sub: 'h3' },
  split: { heading: 'h2' },
  values: { heading: 'h2', sub: 'h3' },
  team: { heading: 'h2', sub: 'h3' },
  staff: { heading: 'h2', sub: 'h3' },
  info: { sub: 'h2' },
  quoteForm: { heading: 'h1' },
  locations: { sub: 'h2' },
  product: { heading: 'h1' },
  faq: { heading: 'h2', sub: 'h3' },
  next: { heading: 'h2' },
  carousel: { heading: 'h2', sub: 'h3' },
  text: { heading: 'h2', sub: 'h3' },
}

export type BlockLike = {
  blockType?: string | null
  headingLevel?: string | null
  subheadingLevel?: string | null
  heading?: string | null
  kicker?: string | null
  variant?: string | null
}

export type H1 = { index: number; blockType: string; what: 'heading' | 'sub'; text?: string }

/** Alle H1'ere på siden ud fra sektionerne. */
export function findH1s(blocks: BlockLike[] = []): H1[] {
  const out: H1[] = []
  blocks.forEach((b, index) => {
    const type = b?.blockType ?? ''
    const def = DEFAULT_LEVELS[type]
    if (!def) return
    // Produkt-toppen i varianten Detaljer viser ikke sin overskrift.
    const headingShown = !(type === 'product' && b.variant === 'detaljer')
    if (headingShown && def.heading && (b.headingLevel || def.heading) === 'h1') {
      // Case-gitteret viser kun overskriften, når den er udfyldt.
      const shown = type !== 'caseList' || Boolean(b.heading?.trim())
      if (shown) out.push({ index, blockType: type, what: 'heading', text: (b.heading ?? b.kicker ?? '').replace(/\*\*/g, '').trim() || undefined })
    }
    if (def.sub && (b.subheadingLevel || def.sub) === 'h1') out.push({ index, blockType: type, what: 'sub' })
  })
  return out
}

/** Dansk beskrivelse af H1'erne, fx: sektion 1 (Top: "Firmagaver …"), sektion 3 (Kort, kortenes overskrifter). */
export function describeH1s(h1s: H1[], names: Record<string, string> = {}): string {
  return h1s
    .map((h) => {
      const name = names[h.blockType] ?? h.blockType
      const detail = h.what === 'sub' ? ', kortenes overskrifter' : h.text ? `: "${h.text.length > 40 ? `${h.text.slice(0, 40)}…` : h.text}"` : ''
      return `sektion ${h.index + 1} (${name}${detail})`
    })
    .join(', ')
}

/** Fejlbesked, hvis siden ikke har præcis én H1, ellers undefined. */
export function h1Problem(blocks: BlockLike[] = [], names: Record<string, string> = {}): string | undefined {
  const h1s = findH1s(blocks)
  if (h1s.length === 1) return undefined
  if (h1s.length === 0)
    return 'Siden har ingen H1 (hovedoverskrift). Vælg "H1" som overskriftsniveau på én sektion, typisk toppen, under "Visning".'
  return `Siden må kun have én H1 (hovedoverskrift), men har ${h1s.length}: ${describeH1s(h1s, names)}. Vælg et andet niveau under "Visning" på de andre.`
}
