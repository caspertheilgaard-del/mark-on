import { createHash, createHmac, timingSafeEqual } from 'node:crypto'

/*
 * Netlifys signatur på udgående webhooks ("JWS secret token").
 *
 * Kilde: Netlify Docs, "Deploy notifications → Payload signature" (docs.netlify.com/site-deploys/deploy-notifications/#payload-signature),
 * som også gælder Forms → Form notifications → Outgoing webhook:
 *   Netlify sender headeren `X-Webhook-Signature` med en JWS (en JWT) signeret med HS256 og hemmeligheden,
 *   man skriver i feltet "JWS secret token". Dens claims er { "iss": "netlify", "sha256": "<hex SHA-256 af request-body>" }.
 * Vi tjekker derfor: alg = HS256, signaturen (HMAC-SHA256 af "header.payload" med hemmeligheden), iss = netlify
 * og at sha256 passer til den rå body, vi har modtaget. Uden hemmelighed afvises alt.
 */

const b64url = (buf: Buffer) => buf.toString('base64').replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_')
const fromB64url = (s: string) => Buffer.from(s.replace(/-/g, '+').replace(/_/g, '/'), 'base64')

export type SignaturResultat = { ok: true } | { ok: false; grund: string }

export function tjekNetlifySignatur(token: string | null | undefined, body: string, secret: string | undefined): SignaturResultat {
  if (!secret) return { ok: false, grund: 'NETLIFY_FORMS_SECRET er ikke sat' }
  if (!token) return { ok: false, grund: 'mangler X-Webhook-Signature' }
  const dele = token.trim().split('.')
  if (dele.length !== 3) return { ok: false, grund: 'signaturen er ikke en JWS' }
  const [h, p, s] = dele
  let header: { alg?: string }
  let claims: { iss?: string; sha256?: string; exp?: number }
  try {
    header = JSON.parse(fromB64url(h).toString('utf8'))
    claims = JSON.parse(fromB64url(p).toString('utf8'))
  } catch {
    return { ok: false, grund: 'signaturen kan ikke læses' }
  }
  if (header.alg !== 'HS256') return { ok: false, grund: 'forkert algoritme' }
  const forventet = createHmac('sha256', secret).update(`${h}.${p}`).digest()
  const faktisk = fromB64url(s)
  if (faktisk.length !== forventet.length || !timingSafeEqual(faktisk, forventet)) return { ok: false, grund: 'forkert signatur' }
  if (claims.iss !== 'netlify') return { ok: false, grund: 'forkert udsteder' }
  if (typeof claims.exp === 'number' && claims.exp * 1000 < Date.now()) return { ok: false, grund: 'signaturen er udløbet' }
  const hash = createHash('sha256').update(body, 'utf8').digest('hex')
  if (typeof claims.sha256 !== 'string' || claims.sha256.toLowerCase() !== hash) return { ok: false, grund: 'body passer ikke til signaturen' }
  return { ok: true }
}

/** Laver en signatur som Netlifys (til tests). */
export function lavNetlifySignatur(body: string, secret: string): string {
  const h = b64url(Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })))
  const p = b64url(Buffer.from(JSON.stringify({ iss: 'netlify', sha256: createHash('sha256').update(body, 'utf8').digest('hex') })))
  const s = b64url(createHmac('sha256', secret).update(`${h}.${p}`).digest())
  return `${h}.${p}.${s}`
}
