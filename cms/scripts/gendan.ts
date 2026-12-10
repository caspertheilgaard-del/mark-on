/*
 * Gendan indholdet fra en backup (src/lib/backup.ts): npm run gendan -- <fil> [ja]
 *   <fil>: en lokal fil (fx backup/2026-12-10.json) eller, med S3_* sat, en nøgle i bucketen (backup/2026-12-10.json).
 *
 * ADVARSEL: alt indhold i databasen (sider, medier, Site osv.) erstattes af backuppens. Ændringer efter backuppen
 * går tabt, og versionshistorikken bliver kun den udgivne udgave og den nyeste kladde. Brugere slettes ikke:
 * brugere fra backuppen, der ikke findes, oprettes uden adgangskode (brug "Glemt adgangskode" eller nulstil-adgang).
 * Billeder og filer ligger i bucketen og røres ikke.
 *
 * Skriver direkte i databasen (uden hooks, validering og builds), så indholdet bliver præcis som i backuppen,
 * med de samme id'er. Byg websitet bagefter (Netlify → markon-dk → Trigger deploy).
 */
import readline from 'node:readline/promises'
import { getPayload, type Payload } from 'payload'
import config from '../src/payload.config'
import { HEMMELIGE_FELTER, hentBackup } from '../src/lib/backup'

const args = process.argv.slice(2)
// `payload run` fjerner argumenter, der starter med --, så bekræftelsen skrives som ordet ja (eller GENDAN_JA=1).
const ja = args.some((a) => a === 'ja' || a === '--ja') || process.env.GENDAN_JA === '1'
const fil = args.find((a) => !a.startsWith('--') && a !== 'ja')
if (!fil) {
  console.error('Brug: npm run gendan -- <fil> [ja]   (fx backup/2026-12-10.json)')
  process.exit(1)
}

const backup = await hentBackup(fil)
const antal = Object.entries(backup.samlinger).map(([s, v]) => `${s}: ${v.docs.length}`).join(', ')
console.log(`\nBackup fra ${new Date(backup.tidspunkt).toLocaleString('da-DK', { timeZone: 'Europe/Copenhagen' })}\n${antal}\n`)
console.log('ADVARSEL: Alt indhold i databasen bliver erstattet af backuppens. Ændringer efter backuppen går tabt.')
console.log(`Database: ${(process.env.DATABASE_URI || '').replace(/\/\/[^@]*@/, '//***@')}\n`)
if (!ja) {
  if (!process.stdin.isTTY) {
    console.error('Skriv ja efter filnavnet for at gendanne uden spørgsmål. Intet er ændret.')
    process.exit(1)
  }
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
  const svar = await rl.question('Skriv GENDAN for at fortsætte: ')
  rl.close()
  if (svar.trim() !== 'GENDAN') {
    console.log('Afbrudt. Intet er ændret.')
    process.exit(1)
  }
}

const payload: Payload = await getPayload({ config })
type Doc = Record<string, unknown> & { id: number | string }
const uden = (d: Record<string, unknown>, ...keys: string[]) => Object.fromEntries(Object.entries(d).filter(([k]) => !keys.includes(k) && !HEMMELIGE_FELTER.has(k)))
const db = payload.db
const drizzle = (db as unknown as { drizzle: { execute: (q: unknown) => Promise<unknown> } }).drizzle
const { sql } = await import('@payloadcms/db-postgres')

// Låse på dokumenter peger på dokumenter, der slettes.
await db.deleteMany({ collection: 'payload-locked-documents', where: {} })

// Rækkefølge, så relationer peger på dokumenter, der allerede findes (billeder før sider, oversider før undersider).
const ORDEN = ['users', 'medier', 'filer', 'tags', 'cases', 'medarbejdere', 'faq-spoergsmaal', 'genbrugelige-sektioner', 'sideskabeloner', 'sider', 'viderestillinger', 'henvendelser', 'aktivitet']
const plads = (s: string) => (ORDEN.indexOf(s) === -1 ? ORDEN.length : ORDEN.indexOf(s))
const raekke = Object.entries(backup.samlinger).sort(([a], [b]) => plads(a) - plads(b))
const samlinger = payload.collections as Record<string, { config: (typeof payload.collections)['sider']['config'] } | undefined>

/** Oversider før undersider. */
function oppefra(docs: Doc[]): Doc[] {
  const ud: Doc[] = []
  const set = new Set<string>()
  const byId = new Map(docs.map((d) => [String(d.id), d]))
  const tilfoej = (d: Doc, dybde = 0) => {
    if (set.has(String(d.id)) || dybde > 50) return
    const p = d.overside as number | string | { id?: number | string } | null | undefined
    const pid = p && typeof p === 'object' ? p.id : p
    if (pid != null && byId.has(String(pid))) tilfoej(byId.get(String(pid))!, dybde + 1)
    set.add(String(d.id))
    ud.push(d)
  }
  docs.forEach((d) => tilfoej(d))
  return ud
}

// Først slettes det nuværende indhold (bagfra), så oprettes backuppens (forfra). Brugere slettes ikke.
for (const [slug] of [...raekke].reverse()) {
  const cfg = samlinger[slug]?.config
  if (!cfg || slug === 'users') continue
  if (cfg.versions) await db.deleteVersions({ collection: slug as never, where: {} })
  await db.deleteMany({ collection: slug as never, where: {} })
}

for (const [slug, { docs, kladder }] of raekke) {
  const cfg = samlinger[slug]?.config
  if (!cfg) {
    console.log(`  ${slug}: findes ikke i CMS'et længere, springes over`)
    continue
  }
  if (slug === 'users') {
    let nye = 0
    for (const u of docs as Doc[]) {
      const findes = await db.findOne({ collection: 'users', where: { id: { equals: u.id } } })
      if (findes) await db.updateOne({ collection: 'users', id: u.id, data: uden(u, 'id') })
      else {
        await db.create({ collection: 'users', data: uden(u, 'id'), customID: u.id } as never)
        nye++
      }
    }
    console.log(`  users: ${docs.length} (${nye} oprettet uden adgangskode)`)
    continue
  }
  for (const d of slug === 'sider' ? oppefra(docs as Doc[]) : (docs as Doc[])) {
    await db.create({ collection: slug as never, data: uden(d, 'id'), customID: d.id } as never)
    if (cfg.versions?.drafts) {
      const v = { collectionSlug: slug as never, parent: d.id, autosave: false, createdAt: String(d.updatedAt ?? d.createdAt), updatedAt: String(d.updatedAt ?? d.createdAt) }
      await db.createVersion({ ...v, versionData: uden(d, 'id') as never })
      const k = (kladder as Doc[]).find((x) => String(x.id) === String(d.id))
      if (k) await db.createVersion({ ...v, versionData: uden(k, 'id') as never, updatedAt: String(k.updatedAt ?? d.updatedAt) })
    }
  }
  // Næste nye dokument skal have et id efter de gendannede.
  const tabel = (typeof cfg.dbName === 'string' && cfg.dbName) || slug.replace(/-/g, '_')
  await drizzle.execute(sql.raw(`select setval(pg_get_serial_sequence('"${tabel}"', 'id'), coalesce((select max(id) from "${tabel}"), 0) + 1, false)`))
  console.log(`  ${slug}: ${docs.length}${kladder.length ? ` (+ ${kladder.length} kladder)` : ''}`)
}

for (const [slug, { udgivet, kladde }] of Object.entries(backup.globaler)) {
  const g = payload.config.globals.find((x) => x.slug === slug)
  if (!g) continue
  const data = uden(udgivet, 'id', 'globalType')
  const findes = await db.findGlobal({ slug, where: {} }).catch(() => null)
  if (findes && Object.keys(findes).length) await db.updateGlobal({ slug, data })
  else await db.createGlobal({ slug, data })
  if (g.versions) {
    await db.deleteVersions({ globalSlug: slug, where: {} } as never)
    const v = { globalSlug: slug, autosave: false, createdAt: String(udgivet.updatedAt ?? new Date().toISOString()), updatedAt: String(udgivet.updatedAt ?? new Date().toISOString()) }
    await db.createGlobalVersion({ ...v, versionData: data as never } as never)
    if (kladde) await db.createGlobalVersion({ ...v, versionData: uden(kladde, 'id', 'globalType') as never, updatedAt: String(kladde.updatedAt ?? v.updatedAt) } as never)
  }
  console.log(`  Global ${slug}${kladde ? ' (+ kladde)' : ''}`)
}

console.log('\nGendannet. Byg websitet igen (Netlify → markon-dk → Trigger deploy), så det viser det gendannede indhold.')
process.exit(0)
