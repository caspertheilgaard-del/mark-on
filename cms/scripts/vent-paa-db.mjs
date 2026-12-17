/*
 * Første trin i CMS-buildet: venter, til databasen tager imod en forbindelse (højst 3 minutter).
 * Er Supabase' pooler fuld (EMAXCONNSESSION, typisk når DATABASE_URI bruger session mode på port 5432),
 * prøver den igen hvert 10. sekund i stedet for at lade migrate fejle med det samme.
 */
import pg from 'pg'

const url = process.env.DATABASE_URI
if (!url) process.exit(0)
const port = (() => { try { return new URL(url).port } catch { return '' } })()
if (port === '5432' && /pooler\.supabase\.com/.test(url))
  console.log('vent-paa-db: DATABASE_URI bruger session mode (port 5432). Skift til transaction mode (port 6543), se cms/README.md.')

const slut = Date.now() + 3 * 60_000
for (let forsoeg = 1; ; forsoeg++) {
  const c = new pg.Client({ connectionString: url, connectionTimeoutMillis: 15_000 })
  try {
    await c.connect()
    await c.query('select 1')
    await c.end()
    if (forsoeg > 1) console.log(`vent-paa-db: forbundet efter ${forsoeg} forsøg.`)
    process.exit(0)
  } catch (err) {
    await c.end().catch(() => {})
    if (Date.now() > slut) {
      console.error(`vent-paa-db: kunne ikke forbinde i 3 minutter: ${err.message}`)
      process.exit(1)
    }
    console.log(`vent-paa-db: ${err.message}. Prøver igen om 10 sekunder.`)
    await new Promise((r) => setTimeout(r, 10_000))
  }
}
