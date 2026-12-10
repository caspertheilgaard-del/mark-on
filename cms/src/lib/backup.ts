import fs from 'node:fs'
import path from 'node:path'
import type { Payload } from 'payload'

/*
 * Backup af alt indhold som én JSON-fil: alle samlinger og globaler, udgivet og nyeste kladde (ikke ældre versioner).
 * Billeder og filer ligger allerede i S3-bucketen og kommer ikke med.
 *  - Med S3_BUCKET: gemmes i bucketen under backup/AAAA-MM-DD.json, og filer ældre end 30 dage slettes.
 *  - Uden: gemmes i cms/backup/ (lokalt, til test).
 * Gendannes med `npm run gendan -- <fil>` (scripts/gendan.ts).
 */

export const BACKUP_DAGE = 30
export const BACKUP_PREFIX = 'backup/'

// Payloads egne samlinger (job-kø, låse, præferencer, migrationer, 2FA-forsøg) kommer ikke med.
const SPRING_OVER = new Set(['payload-jobs', 'payload-locked-documents', 'payload-preferences', 'payload-migrations', 'totp-attempts', 'payload-kv'])
// Hemmeligheder gemmes aldrig i backuppen.
export const HEMMELIGE_FELTER = new Set(['hash', 'salt', 'password', 'resetPasswordToken', 'resetPasswordExpiration', 'totpSecret', 'apiKey', 'apiKeyIndex', 'sessions', 'loginAttempts', 'lockUntil', '_verificationToken'])

type Doc = Record<string, unknown> & { id?: number | string; _status?: string }
export type Backup = {
  format: 'markon-backup'
  version: 1
  tidspunkt: string
  samlinger: Record<string, { docs: Doc[]; kladder: Doc[] }>
  globaler: Record<string, { udgivet: Doc; kladde?: Doc }>
}

const rens = (v: unknown): unknown =>
  Array.isArray(v)
    ? v.map(rens)
    : v && typeof v === 'object'
      ? Object.fromEntries(Object.entries(v).filter(([k]) => !HEMMELIGE_FELTER.has(k)).map(([k, x]) => [k, rens(x)]))
      : v

export const backupSamlinger = (payload: Payload) => payload.config.collections.map((c) => c.slug).filter((s) => !SPRING_OVER.has(s))

export async function lavBackup(payload: Payload): Promise<Backup> {
  const out: Backup = { format: 'markon-backup', version: 1, tidspunkt: new Date().toISOString(), samlinger: {}, globaler: {} }
  for (const slug of backupSamlinger(payload)) {
    const cfg = payload.collections[slug].config
    const base = { collection: slug as never, depth: 0, limit: 0, pagination: false, overrideAccess: true, showHiddenFields: true } as const
    const docs = (await payload.find({ ...base, draft: false })).docs as unknown as Doc[]
    let kladder: Doc[] = []
    if (cfg.versions?.drafts) {
      const nyeste = (await payload.find({ ...base, draft: true })).docs as unknown as Doc[]
      const byId = new Map(docs.map((d) => [String(d.id), JSON.stringify(d)]))
      kladder = nyeste.filter((d) => byId.get(String(d.id)) !== JSON.stringify(d))
    }
    out.samlinger[slug] = { docs: rens(docs) as Doc[], kladder: rens(kladder) as Doc[] }
  }
  for (const g of payload.config.globals) {
    const base = { slug: g.slug as never, depth: 0, overrideAccess: true, showHiddenFields: true } as const
    const udgivet = (await payload.findGlobal({ ...base, draft: false })) as unknown as Doc
    const kladde = g.versions?.drafts ? ((await payload.findGlobal({ ...base, draft: true })) as unknown as Doc) : undefined
    out.globaler[g.slug] = { udgivet: rens(udgivet) as Doc, ...(kladde && JSON.stringify(kladde) !== JSON.stringify(udgivet) ? { kladde: rens(kladde) as Doc } : {}) }
  }
  return out
}

/** Dagens filnavn i dansk tid: backup/2026-12-10.json. */
export const backupNavn = (d = new Date()) => `${BACKUP_PREFIX}${d.toLocaleDateString('sv-SE', { timeZone: 'Europe/Copenhagen' })}.json`

const lokalMappe = () => path.resolve(process.cwd(), 'backup')

async function s3() {
  const { S3Client, PutObjectCommand, ListObjectsV2Command, DeleteObjectsCommand, GetObjectCommand } = await import('@aws-sdk/client-s3')
  const client = new S3Client({
    endpoint: process.env.S3_ENDPOINT,
    region: process.env.S3_REGION,
    forcePathStyle: true,
    credentials: { accessKeyId: process.env.S3_ACCESS_KEY_ID || '', secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '' },
  })
  return { client, PutObjectCommand, ListObjectsV2Command, DeleteObjectsCommand, GetObjectCommand, Bucket: process.env.S3_BUCKET! }
}

/** Gemmer backuppen og sletter backups ældre end 30 dage. Returnerer hvor den ligger, og hvad der blev slettet. */
export async function gemBackup(backup: Backup, nu = new Date()): Promise<{ sted: string; bytes: number; slettet: string[] }> {
  const navn = backupNavn(nu)
  const body = JSON.stringify(backup)
  const graense = new Date(nu.getTime() - BACKUP_DAGE * 24 * 3600 * 1000).toLocaleDateString('sv-SE', { timeZone: 'Europe/Copenhagen' })
  const forGammel = (key: string) => {
    const m = key.match(/(\d{4}-\d{2}-\d{2})\.json$/)
    return Boolean(m && m[1] < graense)
  }
  if (process.env.S3_BUCKET) {
    const { client, PutObjectCommand, ListObjectsV2Command, DeleteObjectsCommand, Bucket } = await s3()
    await client.send(new PutObjectCommand({ Bucket, Key: navn, Body: body, ContentType: 'application/json' }))
    const slettet: string[] = []
    let token: string | undefined
    do {
      const res = await client.send(new ListObjectsV2Command({ Bucket, Prefix: BACKUP_PREFIX, ContinuationToken: token }))
      const gamle = (res.Contents ?? []).map((o) => o.Key!).filter((k) => k && forGammel(k))
      if (gamle.length) {
        await client.send(new DeleteObjectsCommand({ Bucket, Delete: { Objects: gamle.map((Key) => ({ Key })) } }))
        slettet.push(...gamle)
      }
      token = res.IsTruncated ? res.NextContinuationToken : undefined
    } while (token)
    return { sted: `s3://${Bucket}/${navn}`, bytes: Buffer.byteLength(body), slettet }
  }
  const dir = lokalMappe()
  fs.mkdirSync(dir, { recursive: true })
  const fil = path.join(dir, path.basename(navn))
  fs.writeFileSync(fil, body)
  const slettet = fs.readdirSync(dir).filter((f) => forGammel(f))
  for (const f of slettet) fs.unlinkSync(path.join(dir, f))
  return { sted: fil, bytes: Buffer.byteLength(body), slettet }
}

/** Læser en backup: en lokal fil, eller en nøgle i bucketen (fx backup/2026-12-10.json), når filen ikke findes lokalt. */
export async function hentBackup(navn: string): Promise<Backup> {
  let tekst: string
  if (fs.existsSync(navn)) tekst = fs.readFileSync(navn, 'utf8')
  else if (process.env.S3_BUCKET) {
    const { client, GetObjectCommand, Bucket } = await s3()
    const key = navn.startsWith(BACKUP_PREFIX) ? navn : `${BACKUP_PREFIX}${navn}`
    const res = await client.send(new GetObjectCommand({ Bucket, Key: key }))
    tekst = await res.Body!.transformToString('utf8')
  } else throw new Error(`Filen ${navn} findes ikke.`)
  const data = JSON.parse(tekst) as Backup
  if (data.format !== 'markon-backup' || data.version !== 1) throw new Error('Filen er ikke en MarkOn-backup.')
  return data
}
