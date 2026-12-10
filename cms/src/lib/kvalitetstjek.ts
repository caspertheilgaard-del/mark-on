import { ValidationError, type CollectionBeforeChangeHook, type PayloadRequest } from 'payload'
import { blockNames } from '../blocks'
import type { Ctx } from './linksFoelger'

/*
 * Kvalitetstjek, før en side udgives (kladder tjekkes ikke). Stopper udgivelsen med en dansk liste over:
 *  - interne links (der starter med /) til sider, der ikke findes eller ikke er udgivet (som Sites linktjek,
 *    src/lib/linkTjek.ts). Links til en aktiv viderestilling og til filer (fx /filer/katalog.pdf) er i orden.
 *  - billeder uden alt-tekst
 *  - tomme links: tekst uden adresse, adresse uden tekst, eller [tekst]() i en tekst.
 * Kun én H1 tjekkes allerede af feltet Sektioner (src/collections/Sider.ts) og står ikke her igen.
 * Springes over, når CMS'et selv gemmer (flytning, import, gendannelse).
 */

const bare = (u: string) => u.replace(/[#?].*$/, '').replace(/\/+$/, '') || '/'
const erFil = (u: string) => /\.[a-z0-9]{2,5}$/i.test(bare(u)) || bare(u).startsWith('/filer/')
const intern = (u: string) => u.startsWith('/') && !u.startsWith('//')
const tom = (v: unknown) => v == null || (typeof v === 'string' && v.trim() === '')

type Fejl = { path: string; label: string; message: string }
type Hit = { path: string; href: string }

function hvor(path: string, data: Record<string, unknown>): string {
  const [top, i] = path.split('.')
  if (top === 'blocks' && i != null) {
    const b = (data.blocks as { blockType?: string }[] | undefined)?.[Number(i)]
    return `Sektion ${Number(i) + 1} (${blockNames[b?.blockType ?? ''] ?? b?.blockType ?? 'sektion'})`
  }
  if (top === 'breadcrumbs') return `Brødkrumme ${Number(i) + 1}`
  if (top === 'seo') return 'SEO'
  return top
}

export function find(data: Record<string, unknown>) {
  const links: Hit[] = []
  const alt: string[] = []
  const tomme: string[] = []
  const walk = (v: unknown, path: string) => {
    if (typeof v === 'string') {
      for (const m of v.matchAll(/\]\((\/[^()\s]*)\)/g)) links.push({ path, href: m[1] })
      if (/\[[^\]\n]*\]\(\s*\)/.test(v) || /\[\s*\]\([^)\s]+\)/.test(v)) tomme.push(path)
      return
    }
    if (Array.isArray(v)) return v.forEach((x, i) => walk(x, `${path}.${i}`))
    if (!v || typeof v !== 'object') return
    const o = v as Record<string, unknown>
    const p = (k: string) => (path ? `${path}.${k}` : k)
    // Billede med alt-felt: et valgt billede (eller en liste af billeder) kræver en alt-tekst. En pladsholder gør ikke.
    if ('alt' in o && tom(o.alt)) {
      const harBillede = o.src != null || (Array.isArray(o.images) && o.images.length > 0)
      if (harBillede) alt.push(p('alt'))
    }
    // Link med tekst og adresse: begge eller ingen. Brødkrummernes sidste led (siden selv) har ingen adresse.
    if ('label' in o && 'href' in o && !path.startsWith('breadcrumbs') && tom(o.label) !== tom(o.href)) tomme.push(tom(o.href) ? p('href') : p('label'))
    for (const [k, x] of Object.entries(o)) {
      if ((k === 'href' || k === 'canonical') && typeof x === 'string' && x.trim()) links.push({ path: p(k), href: x.trim() })
      else walk(x, p(k))
    }
  }
  walk({ blocks: data.blocks, breadcrumbs: data.breadcrumbs, seo: data.seo }, '')
  return { links, alt, tomme }
}

async function kendteAdresser(req: PayloadRequest): Promise<Set<string>> {
  const base = { depth: 0, limit: 0, pagination: false, overrideAccess: true, req } as const
  const { docs } = await req.payload.find({ ...base, collection: 'sider', where: { _status: { equals: 'published' } }, draft: false, select: { url: true } })
  const videre = await req.payload
    .find({ ...base, collection: 'viderestillinger' as never, where: { aktiv: { not_equals: false } } })
    .then((r) => r.docs as unknown as { fra?: string }[])
    .catch(() => [])
  return new Set([...(docs as { url?: string | null }[]).map((d) => bare(d.url ?? '')), ...videre.map((v) => bare(v.fra ?? ''))])
}

export const kvalitetstjek: CollectionBeforeChangeHook = async ({ data: indkommende, req, originalDoc }) => {
  const ctx = (req.context ?? {}) as Ctx
  if (indkommende?._status !== 'published' || ctx.linksFoelger || ctx.flytning || ctx.skipBuildHook) return indkommende
  // En planlagt udgivelse sender kun _status: resten står i den nyeste kladde (originalDoc).
  const data = { ...(originalDoc ?? {}), ...indkommende } as Record<string, unknown>
  const { links, alt, tomme } = find(data)
  const fejl: Fejl[] = []
  const add = (path: string, tekst: string) => fejl.push({ path, label: `${hvor(path, data)}: ${tekst}`, message: tekst })

  const interne = links.filter((l) => intern(l.href) && !erFil(l.href))
  if (interne.length) {
    const kendte = await kendteAdresser(req)
    // Siden selv og undersider, der flytter med i samme udgivelse (src/fields/sidetrae.ts), findes om et øjeblik.
    if (typeof data.url === 'string') kendte.add(bare(data.url))
    const plan = originalDoc?.id != null ? ((req.context as Record<string, unknown>)[`sidetrae:${originalDoc.id}`] as { flyt?: { til: string }[] } | undefined) : undefined
    for (const f of plan?.flyt ?? []) kendte.add(bare(f.til))
    for (const l of interne)
      if (!kendte.has(bare(l.href))) add(l.path, `linket ${l.href} fører ikke til en udgivet side`)
  }
  for (const p of alt) add(p, 'billedet mangler en alt-tekst')
  for (const p of tomme) add(p, p.endsWith('.href') ? 'linket har tekst men ingen adresse' : p.endsWith('.label') ? 'linket har en adresse men ingen tekst' : 'et link i teksten mangler tekst eller adresse')

  if (fejl.length) throw new ValidationError({ collection: 'sider', errors: fejl, req, id: originalDoc?.id }, req.t)
  return indkommende
}
