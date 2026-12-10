import type { Access, FieldAccess } from 'payload'
import { apiNoegleUdenPreview } from '../lib/toFaktor'

type Role = 'admin' | 'redaktoer' | 'preview'
type WithRole = { rolle?: Role | null; _strategy?: string }

/*
 * En API-nøgle må kun give adgang til brugeren med rollen Preview (kun læsning). Har en anden bruger alligevel en
 * nøgle (fx sat direkte i databasen), giver den ingen adgang her: nøglen omgår to-trins-login.
 */
const bruger = (user: unknown) => (apiNoegleUdenPreview(user) ? null : (user as WithRole | null))

export const isAdmin: Access = ({ req }) => bruger(req.user)?.rolle === 'admin'
export const isAdminField: FieldAccess = ({ req }) => bruger(req.user)?.rolle === 'admin'
/** Logget ind som Admin eller Redaktør. Preview-brugeren (kun læsning, API-nøgle) tæller ikke med. */
export const isLoggedIn: Access = ({ req }) => {
  const user = bruger(req.user)
  return Boolean(user) && user!.rolle !== 'preview'
}

/** Alle kan læse udgivet indhold (Astro henter det ved build). Kladder kræver login (med kode, hvis to-trins-login er slået til). */
export { laesUdgivetEllerFuld as publishedOrLoggedIn } from '../lib/toFaktor'

/** Admin ser alle brugere; en redaktør kun sig selv. Preview-brugeren ser kun sig selv. */
export const adminOrSelf: Access = ({ req }) => {
  const user = bruger(req.user) as (WithRole & { id: number | string }) | null
  if (!user) return false
  if (user.rolle === 'admin') return true
  return { id: { equals: user.id } }
}

/** Admin kan ændre alle brugere, en redaktør sig selv. Preview-brugeren kan aldrig ændre noget (heller ikke sig selv). */
export const adminOrSelfIkkePreview: Access = (args) => {
  const user = bruger(args.req.user)
  if (!user || user.rolle === 'preview') return false
  return adminOrSelf(args)
}
