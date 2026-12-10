/*
 * Kører i Netlify-buildet efter importen (npm run flyt-til-samlinger). Til et CMS, der allerede har
 * indhold fra før samlingerne fandtes. Gør kun noget én gang:
 *   - Medarbejdere: er samlingen tom, kopieres personerne fra Site → Medarbejdere (de udgivne grupper)
 *     ind i samlingen med gruppe og rækkefølge. Sites gamle lister røres ikke; websitet bruger
 *     samlingen, så snart en gruppe har medarbejdere der.
 *   - Faste tekster: er globalen tom, får den telefon og mail fra src/content/faste-tekster.json.
 * Og ved hvert build (sikkerhed):
 *   - API-nøgler: kun brugeren med rollen Preview må have en (en nøgle omgår to-trins-login). Har en anden bruger
 *     en nøgle (fx fra før reglen, eller sat direkte i databasen), fjernes den, og det skrives i build-loggen.
 * Netlify build hook kaldes ikke.
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { getPayload } from 'payload'
import config from '../src/payload.config'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const context = { skipBuildHook: true, ingenAktivitet: true }
const payload = await getPayload({ config })

const { totalDocs } = await payload.count({ collection: 'medarbejdere', overrideAccess: true })
if (totalDocs === 0) {
  const site = await payload.findGlobal({ slug: 'site', depth: 0, overrideAccess: true })
  let order = 0
  for (const group of site.staff ?? []) {
    for (const p of group.people ?? []) {
      order += 10
      await payload.create({
        collection: 'medarbejdere',
        data: {
          name: p.name,
          role: p.role,
          gruppe: group.title ?? 'Medarbejdere',
          raekkefoelge: order,
          photo: p.photo ?? undefined,
          phone: p.phone ?? undefined,
          email: p.email,
        } as never,
        context,
        overrideAccess: true,
      })
    }
  }
  console.log(order ? `Medarbejdere: ${order / 10} personer kopieret fra Site.` : 'Medarbejdere: ingen personer i Site.')
} else {
  console.log(`Medarbejdere: springes over (der er allerede ${totalDocs}).`)
}

// API-nøgler på andre end Preview: fjern dem (adgangen er også spærret i src/access og src/lib/toFaktor.ts).
const medNoegle = await payload.db.find({
  collection: 'users',
  where: { and: [{ rolle: { not_equals: 'preview' } }, { or: [{ apiKeyIndex: { exists: true } }, { apiKey: { exists: true } }, { enableAPIKey: { equals: true } }] }] },
  limit: 0,
  pagination: false,
})
for (const u of medNoegle.docs as { id: number; email?: string; apiKeyIndex?: string | null; apiKey?: string | null; enableAPIKey?: boolean | null }[]) {
  if (!u.apiKeyIndex && !u.apiKey && !u.enableAPIKey) continue
  await payload.update({ collection: 'users', id: u.id, data: { apiKey: null, enableAPIKey: false } as never, overrideAccess: true, context: { skipBuildHook: true } })
  console.log(`API-nøgle fjernet fra ${u.email ?? u.id} (kun rollen Preview må have en).`)
}

const tekster = await payload.findGlobal({ slug: 'faste-tekster', depth: 0, overrideAccess: true })
const file = path.resolve(dirname, '../../src/content/faste-tekster.json')
if (!(tekster.tekster ?? []).length && fs.existsSync(file)) {
  const rows = JSON.parse(fs.readFileSync(file, 'utf8')).tekster
  await payload.updateGlobal({ slug: 'faste-tekster', data: { tekster: rows }, context, overrideAccess: true })
  console.log(`Faste tekster: ${rows.length} oprettet.`)
} else {
  console.log('Faste tekster: springes over.')
}
process.exit(0)
