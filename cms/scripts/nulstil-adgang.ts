/*
 * Nødadgang til CMS'et uden mail. Kører i Netlify-buildet (npm run nulstil-adgang).
 * Gør kun noget, når både ADMIN_NULSTIL_EMAIL og ADMIN_NULSTIL_ADGANGSKODE er sat:
 *   - findes brugeren, får den den nye adgangskode, rollen Admin, låses op, og to-trins-login slås fra
 *     (fx hvis telefonen med koden er væk). Den kan slås til igen under brugerens profil. En eventuel API-nøgle
 *     fjernes, og alle brugerens logins (sessions) slettes, så den, der havde adgang før, er logget ud.
 *   - findes den ikke, oprettes den som Admin
 * Slet de to variabler i Netlify bagefter, og skift adgangskoden i CMS'et.
 */
import { getPayload } from 'payload'
import config from '../src/payload.config'

const email = process.env.ADMIN_NULSTIL_EMAIL?.trim().toLowerCase()
const password = process.env.ADMIN_NULSTIL_ADGANGSKODE

if (!email || !password) process.exit(0)
if (password.length < 12) {
  console.error('ADMIN_NULSTIL_ADGANGSKODE skal være mindst 12 tegn. Intet er ændret.')
  process.exit(1)
}

const payload = await getPayload({ config })
const { docs } = await payload.find({ collection: 'users', where: { email: { equals: email } }, limit: 1, overrideAccess: true })

if (docs[0]) {
  await payload.update({
    collection: 'users',
    id: docs[0].id,
    data: { password, rolle: 'admin', loginAttempts: 0, lockUntil: null, totpSecret: null, apiKey: null, enableAPIKey: false } as never,
    overrideAccess: true,
    context: { ingenAktivitet: true },
  })
  // Log brugeren ud overalt (Payloads sessions kan ikke ændres med update, kun direkte som ved logout).
  const row = (await payload.db.findOne({ collection: 'users', where: { id: { equals: docs[0].id } } })) as Record<string, unknown> | null
  if (row) await payload.db.updateOne({ collection: 'users', id: docs[0].id, data: { ...row, sessions: [], apiKey: null, apiKeyIndex: null, enableAPIKey: false }, returning: false })
  // Forkerte koder tælles i payload-totp's egen samling: nulstil dem også.
  await payload.delete({ collection: 'totp-attempts' as never, where: { id: { equals: docs[0].id } }, overrideAccess: true }).catch(() => null)
  console.log(`Nødadgang: ny adgangskode sat for ${email} (Admin), to-trins-login og API-nøgle er slået fra, og alle logins er afsluttet. Slet ADMIN_NULSTIL_* i Netlify nu.`)
} else {
  await payload.create({ collection: 'users', data: { email, password, rolle: 'admin' } as never, overrideAccess: true })
  console.log(`Nødadgang: ${email} er oprettet som Admin. Slet ADMIN_NULSTIL_* i Netlify nu.`)
}
process.exit(0)
