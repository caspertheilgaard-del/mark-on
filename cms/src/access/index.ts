import type { Access, FieldAccess } from 'payload'

type Role = 'admin' | 'redaktoer'
type WithRole = { rolle?: Role | null }

export const isAdmin: Access = ({ req }) => (req.user as WithRole | null)?.rolle === 'admin'
export const isAdminField: FieldAccess = ({ req }) => (req.user as WithRole | null)?.rolle === 'admin'
export const isLoggedIn: Access = ({ req }) => Boolean(req.user)

/** Alle kan læse udgivet indhold (Astro henter det ved build). Kladder kræver login (med kode, hvis to-trins-login er slået til). */
export { laesUdgivetEllerFuld as publishedOrLoggedIn } from '../lib/toFaktor'

/** Admin ser alle brugere; en redaktør kun sig selv. */
export const adminOrSelf: Access = ({ req }) => {
  const user = req.user as (WithRole & { id: number | string }) | null
  if (!user) return false
  if (user.rolle === 'admin') return true
  return { id: { equals: user.id } }
}
