/*
 * Flytter indholdet fra Astro-repoet ind i Payload:
 *   - alle sider i src/content/sider/*.json  -> samlingen "sider" (udgivet)
 *   - src/content/site/site.json             -> globalen "site" (udgivet)
 *   - alle billeder, de bruger               -> samlingen "medier"
 * Kør fra cms/:  npm run import
 * Netlify-buildet kører `npm run import:foerste-gang`, som kun importerer, når der ingen sider er.
 * Scriptet kan køres igen: det sletter først sider og medier og importerer forfra.
 * Netlify build hook kaldes ikke under importen.
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { getPayload } from 'payload'
import config from '../src/payload.config'
import { heroMediaKinds } from '../src/blocks'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(dirname, '..', '..')
const SIDER_DIR = path.join(ROOT, 'src/content/sider')
const SITE_FILE = path.join(ROOT, 'src/content/site/site.json')
const IMAGE_RE = /\.(jpe?g|png|webp|gif|avif|svg)$/i
const context = { skipBuildHook: true }

const kindToBlock = Object.fromEntries(Object.entries(heroMediaKinds).map(([block, kind]) => [kind, block]))

type Json = null | boolean | number | string | Json[] | { [key: string]: Json }

const payload = await getPayload({ config })

// Første gang (fra Netlify-buildet): importér kun, hvis der ingen sider er endnu, så redigeret indhold aldrig overskrives.
if (process.env.IMPORT_KUN_HVIS_TOM === '1') {
  const { totalDocs } = await payload.count({ collection: 'sider', overrideAccess: true })
  if (totalDocs > 0) {
    console.log(`Import springes over: der er allerede ${totalDocs} sider i Payload.`)
    process.exit(0)
  }
  console.log('Ingen sider i Payload endnu: importerer indholdet fra src/content/.')
}

// ---------- Billeder ----------
const mediaIds = new Map<string, Promise<number | string>>()
let imageRefs = 0

/** Uploader hver fil én gang (også når samme billede bruges flere steder samtidig). */
function mediaFor(absPath: string, altHint?: string): Promise<number | string> {
  imageRefs++
  let pending = mediaIds.get(absPath)
  if (!pending) {
    if (!fs.existsSync(absPath)) throw new Error(`Billedet findes ikke: ${absPath}`)
    const alt = (altHint && altHint.trim()) || path.basename(absPath).replace(IMAGE_RE, '')
    pending = payload.create({ collection: 'medier', data: { alt }, filePath: absPath, context }).then((doc) => doc.id)
    mediaIds.set(absPath, pending)
  }
  return pending
}

const isImagePath = (v: Json): v is string => typeof v === 'string' && IMAGE_RE.test(v) && v.startsWith('.')

// ---------- JSON -> Payload ----------
async function convert(value: Json, baseDir: string, key = '', altHint?: string): Promise<unknown> {
  if (Array.isArray(value)) {
    if (value.length && value.every(isImagePath)) {
      return Promise.all(value.map(async (v) => ({ billede: await mediaFor(path.resolve(baseDir, v as string), altHint) })))
    }
    if (value.every((v) => typeof v === 'string')) return value.map((v) => ({ linje: v }))
    return Promise.all(value.map((v) => convert(v, baseDir, key, altHint)))
  }
  if (isImagePath(value)) return mediaFor(path.resolve(baseDir, value), altHint)
  if (value && typeof value === 'object') {
    const obj = value as Record<string, Json>
    const alt = typeof obj.alt === 'string' ? obj.alt : altHint
    const out: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(obj)) {
      if (k === 'type' && typeof v === 'string' && key === 'blocks') out.blockType = v
      else out[k] = await convert(v, baseDir, k, alt)
    }
    // Toppens billede er én blok i Payload (media.kind i zod)
    if (key === 'media' && typeof obj.kind === 'string') {
      const { kind, ...rest } = out
      return [{ blockType: kindToBlock[kind as string], ...rest }]
    }
    return out
  }
  return value
}

// ---------- Ryd op ----------
await payload.delete({ collection: 'sider', where: { id: { exists: true } }, context, overrideAccess: true })
await payload.delete({ collection: 'medier', where: { id: { exists: true } }, context, overrideAccess: true })

// ---------- Sider ----------
const files = fs.readdirSync(SIDER_DIR).filter((f) => f.endsWith('.json')).sort()
let blocksInFiles = 0
for (const file of files) {
  const json = JSON.parse(fs.readFileSync(path.join(SIDER_DIR, file), 'utf8')) as Record<string, Json>
  const slug = file.replace(/\.json$/, '')
  blocksInFiles += (json.blocks as Json[]).length
  const data = (await convert(json, SIDER_DIR)) as Record<string, unknown>
  const crumbs = (json.breadcrumbs as { label: string }[] | undefined) ?? []
  const seoTitle = String((json.seo as { title?: string } | undefined)?.title ?? '').split(' | ')[0]
  const titel = crumbs.at(-1)?.label ?? (slug === 'forside' ? 'Forside' : seoTitle || slug)
  await payload.create({
    collection: 'sider',
    data: { ...data, titel, slug, _status: 'published' } as never,
    draft: false,
    context,
    overrideAccess: true,
  })
  console.log(`Side: ${String(json.url).padEnd(40)} ${(json.blocks as Json[]).length} sektioner`)
}

// ---------- Site ----------
const site = JSON.parse(fs.readFileSync(SITE_FILE, 'utf8')) as Record<string, Json>
const siteData = (await convert(site, path.dirname(SITE_FILE), '', 'MarkOn')) as Record<string, unknown>
await payload.updateGlobal({ slug: 'site', data: { ...siteData, _status: 'published' } as never, draft: false, context, overrideAccess: true })
console.log('Site: menu, kontakt, footer og medarbejdere')

// ---------- Optælling ----------
const pages = await payload.find({ collection: 'sider', limit: 0, depth: 0, overrideAccess: true, pagination: false })
const blocksInPayload = pages.docs.reduce((n, d) => n + ((d as { blocks?: unknown[] }).blocks?.length ?? 0), 0)
const mediaCount = await payload.count({ collection: 'medier', overrideAccess: true })
const uniqueFiles = mediaIds.size

const rows = [
  ['Sider', files.length, pages.totalDocs],
  ['Sektioner (blokke)', blocksInFiles, blocksInPayload],
  ['Billeder (unikke filer)', uniqueFiles, mediaCount.totalDocs],
]
console.log('\nOptælling            i filerne   i Payload')
for (const [label, a, b] of rows) console.log(`${String(label).padEnd(24)}${String(a).padStart(6)}${String(b).padStart(12)}  ${a === b ? 'OK' : 'AFVIGER'}`)
console.log(`Billedfelter i alt (brug af billeder): ${imageRefs}`)

const ok = rows.every(([, a, b]) => a === b)
if (!ok) {
  console.error('Importen afviger fra filerne.')
  process.exit(1)
}
process.exit(0)
