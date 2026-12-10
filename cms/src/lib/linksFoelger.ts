import { createLocalReq, type Payload, type PayloadRequest } from 'payload'

/*
 * Links følger med, når en side skifter URL.
 *
 * Når en side udgives med en ny URL:
 *  1. Alle href-felter (og canonical og [tekst](/side/)-links i tekster), der peger på den gamle URL,
 *     rettes til den nye i sider, genbrugelige sektioner, sideskabeloner, cases, FAQ og Site.
 *     Både den udgivne udgave og en nyere kladde rettes, uden at kladden bliver udgivet.
 *  2. Der laves en 301-viderestilling fra den gamle URL (samlingen Viderestillinger). Gamle
 *     viderestillinger til den gamle URL peger nu direkte på den nye, så der ikke bliver kæder,
 *     og en viderestilling fra den nye URL slås fra (der ligger jo en side nu).
 *  3. Undersider (feltet "Overside") flyttes med; de gør selv det samme for deres egne links.
 *
 * Ændringerne laves i samme databasetransaktion som udgivelsen, men hvert dokument i sit eget savepoint
 * (savepoint()), så én side, der ikke kan gemmes, ikke stopper udgivelsen. Fejl skrives i loggen og i
 * sidens felt "Seneste flytning".
 */

export type Ctx = Record<string, unknown> & {
  skipBuildHook?: boolean
  /** Sat, når CMS'et selv retter links (så Sites linktjek ikke stopper rettelsen). */
  linksFoelger?: boolean
  /** Nye URL'er og titler for sider, der netop er udgivet, men måske ikke gemt endnu (id -> side). */
  oversider?: Record<string, { url: string; titel?: string | null }>
  /** Sat, når en underside gemmes som del af en flytning (så laver den ingen egen plan). */
  flytning?: boolean
}

type Session = { db: { transaction: <T>(fn: (tx: unknown) => Promise<T>) => Promise<T> }; resolve: () => Promise<void>; reject: () => Promise<void> }

/**
 * Kører `fn` i et savepoint i `req`s transaktion. Fejler `fn`, rulles kun savepointet tilbage, og fejlen kastes videre.
 * (Payload ruller ellers hele transaktionen tilbage, når en indlejret operation fejler.)
 * Uden transaktion får `fn` en ny forespørgsel med samme bruger og context.
 */
export async function savepoint<T>(req: PayloadRequest, context: Ctx, fn: (r: PayloadRequest) => Promise<T>): Promise<T> {
  const { payload } = req
  const sub = await createLocalReq({ context, user: req.user ?? undefined }, payload)
  const tid = req.transactionID instanceof Promise ? await req.transactionID : req.transactionID
  const sessions = (payload.db as unknown as { sessions?: Record<string, Session> }).sessions
  const session = tid != null ? sessions?.[String(tid)] : undefined
  if (!session || !sessions) return fn(sub)
  let result: T
  await session.db.transaction(async (tx) => {
    const id = `savepoint-${Math.random().toString(36).slice(2)}`
    // Et "falsk" session-objekt: Payloads commit/rollback af den indlejrede operation gør intet; savepointet styres her.
    sessions[id] = { db: tx as Session['db'], resolve: async () => {}, reject: async () => {} }
    sub.transactionID = id
    try {
      result = await fn(sub)
    } finally {
      delete sessions[id]
    }
  })
  return result!
}

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
/** "/a/b/" -> "/a/b" (uden "/" til sidst), så /a/b og /a/b/ er det samme link. */
const stem = (u: string) => u.replace(/\/+$/, '')

const HREF_KEYS = new Set(['href', 'canonical'])

/** Flytninger: gammel URL -> ny URL (fx "/firmagaver/" -> "/gaver/"). */
export type Moves = Map<string, string>

/**
 * Erstatter links til de gamle URL'er med de nye overalt i en værdi: href- og canonical-felter
 * ("/gammel/", "/gammel", "/gammel/#faq") og [tekst](/gammel/)-links i tekster.
 * Returnerer den nye værdi og antal rettelser.
 */
export function replaceLinks(value: unknown, moves: Moves): [unknown, number] {
  const byStem = new Map<string, string>()
  for (const [fra, til] of moves) if (fra !== '/' && fra !== til) byStem.set(stem(fra), til)
  if (!byStem.size) return [value, 0]
  const alt = [...byStem.keys()].sort((a, b) => b.length - a.length).map(esc).join('|')
  const whole = new RegExp(`^(${alt})/?(?=$|[#?])`)
  const inText = new RegExp(`(\\]\\()(${alt})/?(?=[)#?])`, 'g')
  let n = 0
  const walk = (v: unknown, key = ''): unknown => {
    if (typeof v === 'string') {
      const t = v.trim()
      if (HREF_KEYS.has(key) && whole.test(t)) {
        n++
        return t.replace(whole, (_m, st: string) => byStem.get(st)!)
      }
      if (v.includes('](')) {
        return v.replace(inText, (_m, p: string, st: string) => {
          n++
          return `${p}${byStem.get(st)}`
        })
      }
      return v
    }
    if (Array.isArray(v)) return v.map((x) => walk(x, key))
    if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x, k)]))
    return v
  }
  const out = walk(value)
  return [out, n]
}

const SKIP_KEYS = new Set(['id', 'createdAt', 'updatedAt', 'globalType', 'flytteLog'])
const clean = (doc: Record<string, unknown>) => Object.fromEntries(Object.entries(doc).filter(([k]) => !SKIP_KEYS.has(k)))

type Target = { kind: 'collection' | 'global'; slug: string; drafts: boolean; label: string; navn: (d: Record<string, unknown>) => string }

/** Hvor der kan stå links. */
export const TARGETS: Target[] = [
  { kind: 'collection', slug: 'sider', drafts: true, label: 'Side', navn: (d) => `${d.titel ?? ''} (${d.url ?? ''})` },
  { kind: 'collection', slug: 'genbrugelige-sektioner', drafts: true, label: 'Genbrugelig sektion', navn: (d) => String(d.navn ?? d.id) },
  { kind: 'collection', slug: 'sideskabeloner', drafts: true, label: 'Sideskabelon', navn: (d) => String(d.navn ?? d.id) },
  { kind: 'collection', slug: 'cases', drafts: false, label: 'Case', navn: (d) => String(d.customer ?? d.id) },
  { kind: 'collection', slug: 'faq-spoergsmaal', drafts: false, label: 'FAQ', navn: (d) => String(d.question ?? d.id) },
  { kind: 'global', slug: 'site', drafts: true, label: 'Site', navn: () => 'menu, kontakt og footer' },
]

type Doc = Record<string, unknown> & { id?: number | string; _status?: string | null }

async function readBoth(payload: Payload, t: Target, id?: number | string, req?: PayloadRequest): Promise<{ pub?: Doc; latest?: Doc }> {
  const base = { depth: 0, overrideAccess: true, req } as const
  if (t.kind === 'global') {
    const pub = (await payload.findGlobal({ slug: t.slug as never, ...base, draft: false })) as unknown as Doc
    const latest = t.drafts ? ((await payload.findGlobal({ slug: t.slug as never, ...base, draft: true })) as unknown as Doc) : pub
    return { pub, latest }
  }
  const pub = (await payload.findByID({ collection: t.slug as never, id: id!, ...base, draft: false, disableErrors: true })) as unknown as Doc
  const latest = t.drafts
    ? ((await payload.findByID({ collection: t.slug as never, id: id!, ...base, draft: true, disableErrors: true })) as unknown as Doc)
    : pub
  return { pub: pub ?? undefined, latest: latest ?? undefined }
}

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b)

/**
 * Gemmer `transform` af et dokument: den udgivne udgave udgives igen, og en nyere kladde gemmes igen som kladde
 * (så den stadig er den nyeste og ikke bliver udgivet). Returnerer antal rettelser.
 */
export async function rewrite(
  req: PayloadRequest,
  t: Target,
  id: number | string | undefined,
  transform: (d: Doc) => [Doc, number],
  context: Ctx,
  force = false,
): Promise<number> {
  return savepoint(req, context, (r) => rewriteIn(r, t, id, transform, context, force))
}

async function rewriteIn(
  req: PayloadRequest,
  t: Target,
  id: number | string | undefined,
  transform: (d: Doc) => [Doc, number],
  context: Ctx,
  force: boolean,
): Promise<number> {
  const { payload } = req
  const { pub, latest } = await readBoth(payload, t, id, req)
  if (!latest) return 0
  const published = !t.drafts || pub?._status === 'published'
  const newerDraft = t.drafts && latest._status !== 'published' && !!pub && !same(clean(latest), clean({ ...pub, _status: latest._status }))
  let total = 0
  const save = async (data: Doc, draft: boolean) => {
    const body = clean(data) as never
    if (t.kind === 'global') await payload.updateGlobal({ slug: t.slug as never, data: body, draft, depth: 0, overrideAccess: true, req })
    else await payload.update({ collection: t.slug as never, id: id!, data: body, draft, depth: 0, overrideAccess: true, req })
  }
  let savedPublished = false
  if (published && pub) {
    const [d, n] = transform(pub)
    if (n || force) {
      await save(t.drafts ? { ...d, _status: 'published' } : d, false)
      savedPublished = true
      total += n
    }
  }
  if (t.drafts && (newerDraft || !published)) {
    const [d, n] = transform(latest)
    if (n || savedPublished || force) {
      await save({ ...d, _status: 'draft' }, true)
      if (!savedPublished) total += n
    }
  }
  return total
}

export type Fund = { target: Target; id?: number | string; navn: string; antal: number }

/** Finder dokumenter med links til de gamle URL'er (læser kun). `skip`: sider, der alligevel gemmes igen (den flyttede og dens undersider). */
export async function findLinks(req: PayloadRequest, moves: Moves, skip: (number | string)[] = []): Promise<Fund[]> {
  const skipIds = new Set(skip.map(String))
  const { payload } = req
  const out: Fund[] = []
  for (const t of TARGETS) {
    if (t.kind === 'global') {
      const { pub, latest } = await readBoth(payload, t, undefined, req)
      const n = Math.max(pub ? replaceLinks(clean(pub), moves)[1] : 0, latest ? replaceLinks(clean(latest), moves)[1] : 0)
      if (n) out.push({ target: t, navn: t.navn({}), antal: n })
      continue
    }
    for (const draft of t.drafts ? [false, true] : [false]) {
      const { docs } = await payload.find({ collection: t.slug as never, limit: 0, pagination: false, depth: 0, draft, overrideAccess: true, req })
      for (const d of docs as Doc[]) {
        if (t.slug === 'sider' && skipIds.has(String(d.id))) continue
        const n = replaceLinks(clean(d), moves)[1]
        if (!n) continue
        const found = out.find((o) => o.target === t && String(o.id) === String(d.id))
        if (found) found.antal = Math.max(found.antal, n)
        else out.push({ target: t, id: d.id, navn: t.navn(d), antal: n })
      }
    }
  }
  return out
}

/** Retter links i de fundne dokumenter. Returnerer linjer til loggen. */
export async function fixLinks(req: PayloadRequest, fund: Fund[], moves: Moves, context: Ctx): Promise<string[]> {
  const { payload } = req
  const log: string[] = []
  for (const f of fund) {
    try {
      const n = await rewrite(req, f.target, f.id, (d) => replaceLinks(d, moves) as [Doc, number], { ...context, linksFoelger: true, skipBuildHook: true })
      log.push(`${f.target.label} "${f.navn}": ${n || f.antal} link${(n || f.antal) === 1 ? '' : 's'} rettet`)
    } catch (err) {
      payload.logger.error({ err, msg: `Links: kunne ikke rette ${f.target.label} "${f.navn}"` })
      log.push(`FEJL: ${f.target.label} "${f.navn}" kunne ikke rettes (${(err as Error).message}). Ret linket selv.`)
    }
  }
  return log
}

type Rule = { id: number | string; fra: string; til: string; aktiv?: boolean | null; type?: string }
const rkey = (p: string) => stem(p.trim()) || '/'

/** 301 fra den gamle URL til den nye, uden kæder og løkker. Returnerer linjer til loggen. */
export async function redirectMoved(req: PayloadRequest, fra: string, til: string, context: Ctx): Promise<string[]> {
  const { payload } = req
  const log: string[] = []
  const ctx = { ...context, skipBuildHook: true }
  try {
    await savepoint(req, ctx, (r) => redirectIn(r, fra, til, log))
  } catch (err) {
    payload.logger.error({ err, msg: `Viderestilling ${fra} → ${til} kunne ikke laves` })
    log.push(`FEJL: viderestillingen ${fra} → ${til} kunne ikke laves (${(err as Error).message}). Opret den under Indstillinger → Viderestillinger.`)
  }
  return log
}

async function redirectIn(req: PayloadRequest, fra: string, til: string, log: string[]) {
  const { payload } = req
  const all = (await payload.find({ collection: 'viderestillinger' as never, limit: 0, pagination: false, depth: 0, overrideAccess: true, req })).docs as unknown as Rule[]
  const upd = (id: Rule['id'], data: Partial<Rule>) =>
    payload.update({ collection: 'viderestillinger' as never, id, data: data as never, depth: 0, overrideAccess: true, req })
  {
    // Der ligger en side på den nye adresse nu: en viderestilling derfra må ikke sende folk væk.
    for (const r of all.filter((r) => r.aktiv !== false && rkey(r.fra) === rkey(til))) {
      await upd(r.id, { aktiv: false })
      log.push(`Viderestilling ${r.fra} → ${r.til} slået fra (der ligger nu en side på ${r.fra})`)
      r.aktiv = false
    }
    // Ingen kæder: gamle viderestillinger til den gamle URL peger direkte på den nye.
    for (const r of all.filter((r) => rkey(r.til) === rkey(fra) && rkey(r.fra) !== rkey(fra))) {
      if (rkey(r.fra) === rkey(til)) continue
      await upd(r.id, { til })
      log.push(`Viderestilling ${r.fra} peger nu på ${til}`)
    }
    const existing = all.find((r) => rkey(r.fra) === rkey(fra))
    if (existing) {
      await upd(existing.id, { til, aktiv: true, type: '301' })
      log.push(`Viderestilling ${fra} → ${til} (301) opdateret`)
    } else {
      await payload.create({ collection: 'viderestillinger' as never, data: { fra, til, type: '301', aktiv: true } as never, depth: 0, overrideAccess: true, req })
      log.push(`Viderestilling ${fra} → ${til} (301) oprettet`)
    }
  }
}
