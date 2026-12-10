/* Laver en backup nu (samme som den natlige): npm run backup. Uden S3_BUCKET gemmes den i cms/backup/. */
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { gemBackup, lavBackup } from '../src/lib/backup'

const payload = await getPayload({ config })
const r = await gemBackup(await lavBackup(payload))
console.log(`Backup gemt: ${r.sted} (${Math.round(r.bytes / 1024)} kB)${r.slettet.length ? `. Slettet (ældre end 30 dage): ${r.slettet.join(', ')}` : ''}`)
process.exit(0)
