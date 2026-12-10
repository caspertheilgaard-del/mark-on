import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  CollectionAfterLoginHook,
  CollectionConfig,
  Field,
  GlobalAfterChangeHook,
  GlobalConfig,
  PayloadRequest,
} from 'payload'

/*
 * Aktivitetslog (samlingen Aktivitet). Hooks på alle samlinger og globaler skriver én post pr. handling:
 * hvem, hvad (oprettet/ændret/kladde/udgivet/flyttet/slettet/login), hvilket dokument og hvilke felter der er ændret
 * (kun feltnavne, aldrig værdier, og aldrig adgangskoder og andre hemmeligheder).
 * Importen og gendannelse logges ikke (context.ingenAktivitet / direkte i databasen).
 */

const IKKE_LOG = new Set(['aktivitet', 'payload-jobs', 'payload-locked-documents', 'payload-preferences', 'payload-migrations', 'totp-attempts', 'payload-kv'])
const IGNORER = new Set(['updatedAt', 'createdAt', 'id', '_status', 'flytteLog', 'titel_auto', 'loginAttempts', 'lockUntil', 'sessions', 'hash', 'salt', 'password', 'resetPasswordToken', 'resetPasswordExpiration', 'totpSecret', 'apiKey', 'apiKeyIndex', 'hasTotp'])

type Ctx = Record<string, unknown>
type Doc = Record<string, unknown> & { id?: number | string; _status?: string | null }

/** Feltnavn -> label for felterne på øverste niveau (også inde i faner, rækker og grupper uden navn). */
function labels(fields: Field[], out: Record<string, string> = {}): Record<string, string> {
  for (const f of fields) {
    const ff = f as Field & { name?: string; label?: unknown; fields?: Field[]; tabs?: { name?: string; label?: unknown; fields: Field[] }[] }
    if (ff.type === 'tabs') {
      for (const t of ff.tabs ?? []) {
        if (t.name) out[t.name] = typeof t.label === 'string' ? t.label : t.name
        else labels(t.fields, out)
      }
    } else if (ff.name) out[ff.name] = typeof ff.label === 'string' ? ff.label : ff.name
    else if (ff.fields) labels(ff.fields, out)
  }
  return out
}

function aendredeFelter(doc: Doc, prev: Doc | undefined, map: Record<string, string>): string {
  if (!prev) return ''
  const keys = new Set([...Object.keys(doc), ...Object.keys(prev)])
  const ud: string[] = []
  for (const k of keys) {
    if (IGNORER.has(k) || !(k in map)) continue
    if (JSON.stringify(doc[k] ?? null) !== JSON.stringify(prev[k] ?? null)) ud.push(map[k])
  }
  return ud.join(', ')
}

const hvem = (req: PayloadRequest) => {
  const u = req.user as { id?: number | string; name?: string | null; email?: string } | null
  const ctx = (req.context ?? {}) as Ctx
  if (!u) return { hvem: ctx.flytning ? 'CMS (flytning)' : ctx.kilde === 'netlify' ? 'Formularen på websitet' : 'CMS (automatisk)', bruger: null }
  return { hvem: u.name || u.email || String(u.id), bruger: u.id ?? null }
}

const navnPaa = (doc: Doc, useAsTitle?: string) => {
  const t = useAsTitle && doc[useAsTitle] != null ? String(doc[useAsTitle]) : ''
  const url = typeof doc.url === 'string' ? doc.url : ''
  return [t, url && url !== t ? `(${url})` : ''].filter(Boolean).join(' ') || String(doc.id ?? '')
}

async function skriv(req: PayloadRequest, data: Record<string, unknown>) {
  if ((req.context as Ctx)?.ingenAktivitet) return
  try {
    await req.payload.create({ collection: 'aktivitet' as never, data: data as never, overrideAccess: true, depth: 0, req, context: { ingenAktivitet: true } })
  } catch (err) {
    req.payload.logger.error({ err, msg: 'Aktivitetsloggen kunne ikke skrives' })
  }
}

const adminLink = (kind: 'collections' | 'globals', slug: string, id?: number | string) => `/admin/${kind}/${slug}${id != null ? `/${id}` : ''}`

function handling(op: 'create' | 'update', doc: Doc, prev: Doc | undefined, drafts: boolean, req: PayloadRequest): string {
  if ((req.context as Ctx)?.linkRettelse) return 'links'
  if ((req.context as Ctx)?.flytning) return 'flyttet'
  if (op === 'create') return drafts && doc._status === 'published' ? 'udgivet' : 'oprettet'
  if (!drafts) return 'aendret'
  if (doc._status === 'published') return typeof doc.url === 'string' && typeof prev?.url === 'string' && prev.url !== doc.url ? 'flyttet' : 'udgivet'
  if (prev?._status === 'published' && doc._status === 'draft' && (req.context as Ctx)?.afpubliceret) return 'afpubliceret'
  return 'kladde'
}

const ORD: Record<string, string> = { links: 'rettede links i', oprettet: 'oprettede', aendret: 'ændrede', kladde: 'gemte en kladde af', udgivet: 'udgav', afpubliceret: 'fjernede udgivelsen af', flyttet: 'flyttede', slettet: 'slettede' }

export function aktivitetPaaSamling(c: CollectionConfig): CollectionConfig {
  if (IKKE_LOG.has(c.slug)) return c
  const map = labels(c.fields)
  const drafts = Boolean(c.versions && typeof c.versions === 'object' && c.versions.drafts)
  const samling = typeof c.labels?.singular === 'string' ? c.labels.singular : c.slug
  const afterChange: CollectionAfterChangeHook = async ({ doc, previousDoc, operation, req }) => {
    const h = handling(operation, doc, previousDoc, drafts, req)
    let felter = operation === 'update' ? aendredeFelter(doc, previousDoc, map) : ''
    // API-nøglen (Users.ts sætter flaget): kun at den er ændret, aldrig værdien.
    if (c.auth && (req.context as Ctx)?.apiNoegleAendret) {
      delete (req.context as Ctx).apiNoegleAendret
      felter = [felter, 'API-nøgle ændret'].filter(Boolean).join(', ')
    }
    // Login og "Husk mig" opdaterer brugeren (sessions, forsøg). Det er ikke en ændring.
    if (c.auth && operation === 'update' && !felter) return doc
    const w = hvem(req)
    const dokument = navnPaa(doc, c.admin?.useAsTitle)
    await skriv(req, {
      ...w,
      handling: h,
      samling,
      dokument,
      dokumentId: String(doc.id),
      link: adminLink('collections', c.slug, doc.id),
      felter,
      beskrivelse: `${w.hvem} ${ORD[h] ?? h} ${samling.toLowerCase()} "${dokument}"`,
    })
    return doc
  }
  const afterDelete: CollectionAfterDeleteHook = async ({ doc, req }) => {
    const w = hvem(req)
    const dokument = navnPaa(doc, c.admin?.useAsTitle)
    await skriv(req, { ...w, handling: 'slettet', samling, dokument, dokumentId: String(doc.id), beskrivelse: `${w.hvem} slettede ${samling.toLowerCase()} "${dokument}"` })
    return doc
  }
  const hooks = { ...(c.hooks ?? {}) }
  hooks.afterChange = [...(hooks.afterChange ?? []), afterChange]
  hooks.afterDelete = [...(hooks.afterDelete ?? []), afterDelete]
  if (c.auth) {
    const afterLogin: CollectionAfterLoginHook = async ({ user, req }) => {
      const u = user as { id: number | string; name?: string | null; email?: string }
      const navn = u.name || u.email || String(u.id)
      await skriv(req, { hvem: navn, bruger: u.id, handling: 'login', samling, dokument: u.email, dokumentId: String(u.id), link: adminLink('collections', c.slug, u.id), beskrivelse: `${navn} loggede ind` })
      return user
    }
    hooks.afterLogin = [...(hooks.afterLogin ?? []), afterLogin]
  }
  return { ...c, hooks }
}

export function aktivitetPaaGlobal(g: GlobalConfig): GlobalConfig {
  const map = labels(g.fields)
  const drafts = Boolean(g.versions && typeof g.versions === 'object' && g.versions.drafts)
  const navn = typeof g.label === 'string' ? g.label : g.slug
  const afterChange: GlobalAfterChangeHook = async ({ doc, previousDoc, req }) => {
    const h = handling('update', doc, previousDoc, drafts, req)
    const w = hvem(req)
    await skriv(req, {
      ...w,
      handling: h,
      samling: navn,
      dokument: navn,
      link: adminLink('globals', g.slug),
      felter: aendredeFelter(doc, previousDoc, map),
      beskrivelse: `${w.hvem} ${ORD[h] ?? h} ${navn}`,
    })
    return doc
  }
  return { ...g, hooks: { ...(g.hooks ?? {}), afterChange: [...(g.hooks?.afterChange ?? []), afterChange] } }
}

/** Sletter poster ældre end 12 måneder. */
export async function rydOpAktivitet(req: PayloadRequest | { payload: PayloadRequest['payload'] }, maaneder = 12): Promise<number> {
  const graense = new Date()
  graense.setMonth(graense.getMonth() - maaneder)
  const res = await req.payload.delete({ collection: 'aktivitet' as never, where: { createdAt: { less_than: graense.toISOString() } }, overrideAccess: true, context: { ingenAktivitet: true } })
  return res.docs.length
}
