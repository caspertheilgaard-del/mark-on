import type { Access, CollectionConfig, Config, GlobalConfig, PayloadRequest, SanitizedConfig, TaskConfig } from 'payload'
import { payloadTotp } from 'payload-totp'

/*
 * To-trins-login (TOTP) med pluginet payload-totp (vedligeholdt, Payload ^3.88, oversat til dansk).
 *  - Valgfrit pr. bruger: under brugerens egen profil, "Autentificeringsapp" → Opsæt (QR-kode + kode).
 *  - Har brugeren slået det til, skal den 6-cifrede kode tastes efter adgangskoden. Indtil da giver sessionen
 *    ingen adgang til admin eller API'et (pluginet pakker alle samlingers og globalers access ind og har en
 *    egen login-strategi, der først gælder efter koden; et JWT eller en cookie alene er ikke nok).
 *  - KRAEV_2FA=1: alle brugere, der logger ind i admin (Admin og Redaktør, ikke Preview), skal slå det til. Indtil
 *    de har gjort det, sendes de til opsætningen og kan ikke bruge noget andet (se kraevForAdmin herunder og
 *    components/KraevToFaktor.tsx). Redaktører læser også henvendelser med persondata.
 *  - API-nøgler giver adgang uden kode. Derfor gælder en nøgle kun for rollen Preview (kun læsning); en nøgle på
 *    en anden bruger giver ingen adgang (apiNoegleUdenPreview), og Users.ts afviser at sætte den.
 *  - Nødadgangen (npm run nulstil-adgang) slår to-trins-login fra for brugeren.
 *
 * Websitet læser udgivet indhold uden login. Derfor er læsning af de offentlige samlinger ikke pakket ind
 * (custom.totp.disableAccessWrapper.read); kladder kræver fuld adgang (laesUdgivetEllerFuld).
 */

type Bruger = { id?: number | string; rolle?: string | null; hasTotp?: boolean; _strategy?: string; collection?: string }

export const kraev2fa = () => process.env.KRAEV_2FA === '1'

/** Logget ind med en API-nøgle, men ikke som Preview-brugeren: giver ingen adgang. */
export const apiNoegleUdenPreview = (user: unknown) => {
  const u = user as Bruger | null | undefined
  return Boolean(u && u._strategy === 'api-key' && u.rolle !== 'preview')
}

/** Mangler brugeren at slå to-trins-login til (når KRAEV_2FA=1)? Alle roller undtagen Preview. Kun for rigtige logins (med en strategi), ikke CMS'ets egne job. */
export const manglerOpsaetning = (user: Bruger | null | undefined) =>
  Boolean(kraev2fa() && user && user.rolle !== 'preview' && !user.hasTotp && user._strategy && user._strategy !== 'api-key')

/** Er brugeren logget helt ind: kode tastet (hvis slået til) og to-trins-login sat op (hvis det kræves)? */
export function harFuldAdgang(req: Pick<PayloadRequest, 'user'>): boolean {
  const user = req.user as Bruger | null
  if (!user) return false
  if (apiNoegleUdenPreview(user)) return false
  if (user.hasTotp && user._strategy && user._strategy !== 'totp' && user._strategy !== 'api-key') return false
  return !manglerOpsaetning(user)
}

/** Brugeren "Preview" (rollen preview): kun læsning med API-nøgle, til preview-buildet. Kan aldrig ændre noget. */
export const erPreviewBruger = (user: unknown) => (user as Bruger | null)?.rolle === 'preview'

/** Fuld adgang og ikke preview-brugeren: til handlinger, der ændrer noget eller koster (job, alt-tekst, upload). */
export const kanRedigere = (req: Pick<PayloadRequest, 'user'>) => harFuldAdgang(req) && !erPreviewBruger(req.user)

/** Alle kan læse udgivet indhold (Astro henter det ved build). Kladder kræver fuld adgang. */
export const laesUdgivetEllerFuld: Access = ({ req }) => (harFuldAdgang(req) ? true : { _status: { equals: 'published' } })

/** Til samlinger og globaler, hvor alle må læse: pluginet må ikke kræve login for at læse. */
export const offentligLaesning = { totp: { disableAccessWrapper: { read: true } } }

const OPS_SAMLING = ['create', 'delete', 'read', 'readVersions', 'unlock', 'update'] as const
const OPS_GLOBAL = ['read', 'readVersions', 'update'] as const

/** KRAEV_2FA=1: en bruger uden to-trins-login må kun læse sin egen bruger (til opsætningen). En API-nøgle uden rollen Preview giver ingen adgang. */
function kraevForAdmin(inner: Access | undefined, op: string, users: boolean): Access {
  return async (args) => {
    const user = args.req.user as Bruger | null
    if (manglerOpsaetning(user)) return users && op === 'read' ? { id: { equals: user!.id } } : false
    if (apiNoegleUdenPreview(user)) return false
    return inner ? inner(args) : Boolean(user)
  }
}

function pakInd<T extends CollectionConfig | GlobalConfig>(entity: T, ops: readonly string[], users = false): T {
  const access = { ...((entity.access ?? {}) as Record<string, Access | undefined>) }
  for (const op of ops) access[op] = kraevForAdmin(access[op], op, users)
  return { ...entity, access }
}

/** Pluginet (sidst i listen) + kravet om to-trins-login, når KRAEV_2FA=1. */
export function toFaktorPlugins(): ((config: Config) => Config)[] {
  const plugin = payloadTotp({ collection: 'users', forceSetup: false, totp: { issuer: 'MarkOn CMS' } })
  const kraev = (config: Config): Config => {
    // Komponenten står altid i admin (så importMap passer), men gør kun noget, når KRAEV_2FA=1.
    const admin = {
      ...config.admin,
      components: { ...config.admin?.components, providers: [...(config.admin?.components?.providers ?? []), '/components/KraevToFaktor#KraevToFaktor'] },
    }
    if (!kraev2fa()) return { ...config, admin }
    return {
      ...config,
      admin,
      collections: (config.collections ?? []).map((c) => pakInd(c, OPS_SAMLING, c.slug === 'users')),
      globals: (config.globals ?? []).map((g) => pakInd(g, OPS_GLOBAL)),
    }
  }
  return [plugin, kraev]
}

/**
 * Payloads job til planlagte udgivelser henter brugeren, der planlagde, og udgiver med brugerens adgang. En bruger
 * med to-trins-login har ingen kode i et job og ville blive afvist. Jobbet udgiver derfor med fuld adgang (brugeren
 * havde adgang, da udgivelsen blev planlagt) og med brugeren på forespørgslen, så aktivitetsloggen viser hvem.
 */
export function planlagtUdgivelseUdenKode(config: SanitizedConfig): SanitizedConfig {
  const task = config.jobs?.tasks?.find((t) => t.slug === 'schedulePublish') as TaskConfig | undefined
  if (!task) return config
  task.handler = (async ({ input, req }: { input: Record<string, any>; req: PayloadRequest }) => {
    const _status = input?.type === 'unpublish' ? 'draft' : 'published'
    if (input?.user?.value != null && typeof input.user === 'object') {
      const user = (await req.payload.findByID({ collection: input.user.relationTo, id: input.user.value, depth: 0, overrideAccess: true, disableErrors: true })) as Bruger | null
      if (user) req.user = { ...user, collection: input.user.relationTo } as never
    }
    const ctx = _status === 'draft' ? { afpubliceret: true } : {}
    if (input.doc) {
      const idType = (req.payload.collections as Record<string, { customIDType?: string } | undefined>)[input.doc.relationTo]?.customIDType ?? req.payload.db?.defaultIDType ?? 'text'
      const id = idType === 'number' ? Number(input.doc.value) : input.doc.value
      await req.payload.update({ id, collection: input.doc.relationTo, data: { _status } as never, depth: 0, overrideAccess: true, req, context: ctx })
    }
    if (input.global) await req.payload.updateGlobal({ slug: input.global, data: { _status } as never, depth: 0, overrideAccess: true, req, context: ctx })
    return { output: {} }
  }) as never
  return config
}
