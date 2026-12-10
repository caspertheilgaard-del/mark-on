import type { CollectionAfterChangeHook, CollectionBeforeChangeHook, CollectionBeforeValidateHook, Field, FieldHook, PayloadRequest, Validate } from 'payload'
import { sql } from '@payloadcms/db-postgres'
import { fixLinks, findLinks, redirectMoved, replaceLinks, rewrite, TARGETS, type Ctx, type Moves } from '../lib/linksFoelger'
import { triggerBuild } from '../hooks/netlifyBuild'

/*
 * Sidetræ: en side kan have en overside. Så udregnes URL'en som oversidens URL + sidens eget sidste led
 * (/firmagaver/ + kundegaver = /firmagaver/kundegaver/), og brødkrummerne kan laves ud fra kæden
 * (Forside › Firmagaver › Kundegaver), når "Lav brødkrummer automatisk" er slået til.
 *
 * Når en udgivet side skifter URL (eller titel), følger undersiderne med, links rettes, og der
 * laves viderestillinger (src/lib/linksFoelger.ts). Udgivelsen gemmer kun siden og lægger et job i køen
 * ("flytning", src/jobs/), som gør resten og bagefter starter Netlify-buildet. Så kan en stor flytning ikke
 * ramme Netlifys tidsgrænse for selve udgivelsen. Status og resultat står i feltet "Seneste flytning".
 */

type Side = { id?: number | string; url?: string | null; titel?: string | null; overside?: unknown; _status?: string | null }

const idOf = (ref: unknown): number | string | undefined => {
  if (ref == null || ref === '') return undefined
  if (typeof ref === 'object') return (ref as { id?: number | string }).id
  return ref as number | string
}

/** Sidste led af en URL: "/firmagaver/kundegaver/" -> "kundegaver". */
export const lastSegment = (url: unknown) => (typeof url === 'string' ? url.split('/').filter(Boolean).at(-1) ?? '' : '')

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/æ/g, 'ae')
    .replace(/ø/g, 'oe')
    .replace(/å/g, 'aa')
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/** En side, som websitet ser den (udgivet), ellers den nyeste kladde. Nyligt udgivne sider tages fra context. */
async function getSide(req: PayloadRequest, id: number | string): Promise<Side | undefined> {
  const kendt = (req.context as Ctx | undefined)?.oversider?.[String(id)]
  const base = { collection: 'sider' as const, id, depth: 0, overrideAccess: true, req, disableErrors: true } as const
  const pub = (await req.payload.findByID({ ...base, draft: false }).catch(() => null)) as Side | null
  const doc = pub?._status === 'published' ? pub : ((await req.payload.findByID({ ...base, draft: true }).catch(() => null)) as Side | null) ?? pub
  if (!doc) return undefined
  return kendt ? { ...doc, url: kendt.url, titel: kendt.titel ?? doc.titel } : doc
}

/** Kæden af oversider fra toppen og ned (uden siden selv). Stopper ved løkker. */
async function ancestors(req: PayloadRequest, start: unknown, self?: number | string): Promise<Side[] | { loop: string[] }> {
  const chain: Side[] = []
  const seen = new Set<string>(self != null ? [String(self)] : [])
  let id = idOf(start)
  while (id != null) {
    if (seen.has(String(id))) return { loop: [...chain.map((s) => s.titel ?? String(s.id)), '…'] }
    seen.add(String(id))
    const s = await getSide(req, id)
    if (!s) break
    chain.unshift(s)
    if (chain.length > 20) return { loop: chain.map((c) => c.titel ?? String(c.id)) }
    id = idOf(s.overside)
  }
  return chain
}

/** Overside: må ikke være siden selv eller en af dens undersider. */
const oversideValid: Validate = async (value, { req, id }) => {
  const pid = idOf(value)
  if (pid == null) return true
  if (id != null && String(pid) === String(id)) return 'En side kan ikke ligge under sig selv.'
  const chain = await ancestors(req, pid, id)
  if (!Array.isArray(chain)) return 'Det giver en løkke: oversiden ligger (via andre sider) under denne side. Vælg en anden overside.'
  return true
}

export const sidetraeFields: Field[] = [
  {
    name: 'overside',
    label: 'Overside',
    type: 'relationship',
    relationTo: 'sider',
    validate: oversideValid as never,
    filterOptions: ({ id }) => (id != null ? { id: { not_equals: id } } : true),
    admin: {
      position: 'sidebar',
      description:
        'Valgfri. Siden ligger under oversiden: URL\'en bliver oversidens URL + sidens sidste led (fx /firmagaver/ + kundegaver). Skifter oversiden URL, følger denne side med.',
    },
  },
  {
    name: 'autoBrodkrummer',
    label: 'Lav brødkrummer automatisk',
    type: 'checkbox',
    defaultValue: true,
    admin: {
      position: 'sidebar',
      description: 'Forside › oversiderne › denne side, med sidernes titler. Slå fra for at skrive brødkrummerne selv.',
    },
  },
  {
    name: 'flytteLog',
    label: 'Seneste flytning',
    type: 'textarea',
    admin: {
      position: 'sidebar',
      readOnly: true,
      condition: (data) => Boolean(data?.flytteLog),
      description: 'Hvad CMS\'et rettede, sidst siden blev udgivet med en ny URL.',
      components: { Field: '/components/FlytteStatus#FlytteStatus' },
    },
    hooks: { beforeDuplicate: [() => null] },
  },
]

/** Udregner URL'en (med overside) og brødkrummerne (automatisk). Kører efter URL'en er rettet til. */
export const beregnUrlOgBroedkrummer: CollectionBeforeValidateHook = async ({ data, originalDoc, req }) => {
  if (!data) return data
  const self = originalDoc?.id
  const overside = 'overside' in data ? data.overside : originalDoc?.overside
  const titel = (data.titel ?? originalDoc?.titel) as string | undefined
  const auto = 'autoBrodkrummer' in data ? data.autoBrodkrummer : originalDoc?.autoBrodkrummer
  const chain = idOf(overside) != null ? await ancestors(req, overside, self) : []
  if (!Array.isArray(chain)) return data // løkke: valideringen på feltet viser fejlen

  const parent = chain.at(-1)
  if (parent?.url) {
    const url = (data.url ?? originalDoc?.url) as string | undefined
    const led = lastSegment(url) || (titel ? slugify(titel) : '')
    if (led) data.url = `${parent.url.replace(/\/+$/, '')}/${led}/`
  }

  if (auto) {
    const url = (data.url ?? originalDoc?.url) as string | undefined
    if (url === '/') data.breadcrumbs = []
    else if (url)
      data.breadcrumbs = [
        { label: 'Forside', href: '/' },
        ...chain.filter((s) => s.url && s.url !== '/').map((s) => ({ label: s.titel ?? '', href: s.url })),
        { label: titel ?? '', href: null },
      ]
  }
  return data
}

type Flyt = { id: number | string; titel?: string | null; fra?: string; til: string; udgivet: boolean }
export type Plan = { flyt: Flyt[]; moves: [string, string][]; linjer: string[] }
export const I_GANG = 'I gang …'
const planKey = (id: number | string) => `sidetrae:${id}`

/**
 * Undersider (hele grenen, oppefra og ned) med deres nye URL'er, når `top` flytter til `topUrl`.
 * Den udgivne URL er "fra"; kun udgivne sider får viderestillinger.
 */
async function descendants(req: PayloadRequest, top: number | string, topUrl: string): Promise<Flyt[]> {
  const out: Flyt[] = []
  const seen = new Set([String(top)])
  let level: { id: number | string; url: string }[] = [{ id: top, url: topUrl }]
  while (level.length) {
    const next: typeof level = []
    for (const p of level) {
      const { docs } = await req.payload.find({ collection: 'sider', where: { overside: { equals: p.id } }, depth: 0, limit: 0, pagination: false, draft: true, overrideAccess: true, req })
      for (const d of docs as Side[]) {
        if (d.id == null || seen.has(String(d.id))) continue
        seen.add(String(d.id))
        const pub = (await req.payload.findByID({ collection: 'sider', id: d.id, depth: 0, draft: false, overrideAccess: true, req, disableErrors: true })) as Side | null
        const udgivet = pub?._status === 'published'
        const fra = (udgivet ? pub?.url : d.url) ?? undefined
        const til = `${p.url.replace(/\/+$/, '')}/${lastSegment(fra ?? d.url)}/`
        out.push({ id: d.id, titel: d.titel, fra, til, udgivet })
        next.push({ id: d.id, url: til })
      }
    }
    level = next
  }
  return out
}

/**
 * Ved udgivelse: er URL'en (eller titlen) ændret i forhold til den udgivne udgave? Så laves en plan for siden og
 * dens undersider: nye URL'er og viderestillinger. Links i siden selv rettes med det samme, "Seneste flytning"
 * får status "I gang …", og afterChange (koeFlytning) lægger resten i køen som jobbet "flytning".
 * Undersider, der gemmes som en del af planen (context.flytning), laver ikke deres egen plan.
 */
export const planlaegFlytning: CollectionBeforeChangeHook = async ({ data, originalDoc, operation, req }) => {
  if (operation !== 'update' || data?._status !== 'published' || !originalDoc?.id || (req.context as Ctx).flytning) return data
  const id = originalDoc.id as number | string
  const pub = (await req.payload.findByID({ collection: 'sider', id, depth: 0, draft: false, overrideAccess: true, req, disableErrors: true }).catch(() => null)) as Side | null
  // En planlagt udgivelse sender kun _status: resten står i den nyeste kladde (originalDoc).
  const url = (typeof data.url === 'string' ? data.url : originalDoc.url) as unknown
  const titel = (data.titel ?? originalDoc.titel) as string | undefined
  if (!pub || pub._status !== 'published' || !pub.url || typeof url !== 'string') return data
  const urlSkift = pub.url !== url
  const titelSkift = Boolean(titel && pub.titel !== titel)
  if (!urlSkift && !titelSkift) return data

  const boern = await descendants(req, id, url)
  if (!urlSkift && !boern.length) return data
  const flyt: Flyt[] = [{ id, titel, fra: pub.url, til: url, udgivet: true }, ...boern]
  const moves = new Map(flyt.filter((f) => f.udgivet && f.fra && f.fra !== f.til).map((f) => [f.fra!, f.til]))

  // Links i siden selv (fx til dens egne undersider).
  if (moves.size) {
    const egne = { blocks: data.blocks ?? originalDoc.blocks, breadcrumbs: data.breadcrumbs ?? originalDoc.breadcrumbs, seo: data.seo ?? originalDoc.seo }
    const [fixed] = replaceLinks(egne, moves) as [Record<string, unknown>, number]
    Object.assign(data, fixed)
  }

  const dato = new Date().toLocaleString('da-DK', { timeZone: 'Europe/Copenhagen', dateStyle: 'short', timeStyle: 'short' })
  const linjer = urlSkift ? [`${dato}: flyttet fra ${pub.url} til ${url}.`] : [`${dato}: titlen er ændret.`]
  if (moves.size) linjer.push(`Viderestillinger (301): ${[...moves].map(([a, b]) => `${a} → ${b}`).join(', ')}.`)
  if (boern.length) linjer.push(`Undersider, der følger med: ${boern.map((b) => (b.fra !== b.til ? `${b.fra} → ${b.til}` : b.titel)).join(', ')}.`)
  ;(req.context as Record<string, unknown>)[planKey(id)] = { flyt, moves: [...moves], linjer } satisfies Plan
  data.flytteLog = [...linjer, `${I_GANG} Viderestillinger, undersider og links bliver rettet nu. Websitet bygges, når det er færdigt.`].join('\n')
  return data
}

/** Lægger planen fra planlaegFlytning i køen. Buildet startes af jobbet bagefter (ikke af selve udgivelsen). */
export const koeFlytning: CollectionAfterChangeHook = async ({ doc, req }) => {
  const plan = (req.context as Record<string, unknown>)[planKey(doc.id)] as Plan | undefined
  if (!plan) return doc
  delete (req.context as Record<string, unknown>)[planKey(doc.id)]
  await req.payload.jobs.queue({ task: 'flytning' as never, queue: 'flytning', input: { sideId: String(doc.id), plan } as never, req })
  ;(req.context as Record<string, unknown>)[`flytningIKoe:${doc.id}`] = true
  return doc
}

/** Skriver "Seneste flytning" direkte (uden en ny version, og uden at udgive en kladde): på siden og i dens nyeste version. */
export async function skrivFlytteLog(req: PayloadRequest, id: number | string, tekst: string) {
  const db = (req.payload.db as unknown as { drizzle: { execute: (q: unknown) => Promise<unknown> } }).drizzle
  await db.execute(sql`update "sider" set "flytte_log" = ${tekst} where "id" = ${Number(id)}`)
  await db.execute(sql`update "_sider_v" set "version_flytte_log" = ${tekst} where "parent_id" = ${Number(id)} and "latest" = true`)
}

/**
 * Jobbet "flytning": viderestillinger, undersider (oppefra og ned) og links i andre dokumenter, og til sidst
 * Netlify-buildet. Kan køres igen, hvis det bliver afbrudt: viderestillinger opdateres, og links, der allerede er
 * rettet, findes ikke igen.
 */
export async function udfoerFlytning(req: PayloadRequest, sideId: string, plan: Plan): Promise<string[]> {
  const { payload } = req
  const moves: Moves = new Map(plan.moves)
  // Undersiderne udregner URL og brødkrummer ud fra oversidernes nye URL'er og titler.
  const oversider: NonNullable<Ctx['oversider']> = {}
  for (const f of plan.flyt) oversider[String(f.id)] = { url: f.til, titel: f.titel }
  const context: Ctx = { skipBuildHook: true, flytning: true, linksFoelger: true, oversider }
  const log: string[] = []
  for (const [fra, til] of moves) log.push(...(await redirectMoved(req, fra, til, context)))
  const sider = TARGETS.find((t) => t.slug === 'sider')!
  for (const f of plan.flyt.slice(1)) {
    try {
      await rewrite(req, sider, f.id, (d) => replaceLinks(d, moves) as [Record<string, unknown>, number], context, true)
      log.push(`Underside ${f.til} gemt igen`)
    } catch (err) {
      payload.logger.error({ err, msg: `Sidetræ: undersiden ${f.fra} kunne ikke flyttes` })
      log.push(`FEJL: undersiden ${f.fra} kunne ikke flyttes til ${f.til} (${(err as Error).message}). Åbn den, og gem den igen.`)
    }
  }
  const fund = moves.size ? await findLinks(req, moves, plan.flyt.map((f) => f.id)) : []
  log.push(...(await fixLinks(req, fund, moves, { ...context, linkRettelse: true })))
  const side = plan.flyt[0]
  payload.logger.info(`Side ${side?.til} udgivet:\n  ${log.join('\n  ')}`)

  const linjer = [...plan.linjer]
  if (moves.size)
    linjer.push(fund.length ? `Links rettet i: ${fund.map((f) => `${f.target.label} "${f.navn}"`).join(', ')}.` : 'Ingen andre steder linkede til de gamle adresser.')
  const fejl = log.filter((l) => l.startsWith('FEJL'))
  const slut = new Date().toLocaleString('da-DK', { timeZone: 'Europe/Copenhagen', timeStyle: 'short' })
  linjer.push(fejl.length ? fejl.join('\n') : `Færdig kl. ${slut}. Websitet bygges nu.`)
  await skrivFlytteLog(req, sideId, linjer.join('\n'))
  await triggerBuild(req, `sider flyttet (${side?.fra} → ${side?.til})`)
  return log
}

/* Kopiér side: URL og id får "-kopi" (unikt), titlen "(kopi)". Kopien gemmes som kladde (admin sender _status: draft). */
async function unik(req: PayloadRequest, field: 'url' | 'slug', make: (n: number) => string): Promise<string> {
  for (let n = 1; n < 100; n++) {
    const v = make(n)
    const { totalDocs } = await req.payload.count({ collection: 'sider', where: { [field]: { equals: v } }, overrideAccess: true, req })
    if (!totalDocs) return v
  }
  return make(Date.now())
}
const suffix = (n: number) => (n === 1 ? '-kopi' : `-kopi-${n}`)

export const kopiUrl: FieldHook = ({ value, req }) =>
  typeof value === 'string' ? unik(req, 'url', (n) => (value === '/' ? `/forside${suffix(n)}/` : `${value.replace(/\/+$/, '')}${suffix(n)}/`)) : value
export const kopiSlug: FieldHook = ({ value, req }) => (typeof value === 'string' && value ? unik(req, 'slug', (n) => `${value}${suffix(n)}`) : value)
export const kopiTitel: FieldHook = ({ value }) => (typeof value === 'string' ? `${value} (kopi)` : value)
