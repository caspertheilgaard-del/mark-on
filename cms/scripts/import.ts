/*
 * Flytter indholdet fra Astro-repoet ind i Payload:
 *   - alle sider i src/content/sider/*.json  -> samlingen "sider" (udgivet)
 *   - src/content/site/site.json             -> globalen "site" (udgivet)
 *   - alle billeder, de bruger               -> samlingen "medier"
 *   - medarbejderne i site.json              -> samlingen "medarbejdere" (Site beholder kun grupperne)
 *   - cases i Case-gitteret på /inspiration/ -> samlingen "cases" (gitteret vælger dem derfra)
 *   - src/content/faste-tekster.json         -> globalen "faste-tekster"
 *   - to sideskabeloner med pladsholdere      -> samlingen "sideskabeloner"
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
const TEKSTER_FILE = path.join(ROOT, 'src/content/faste-tekster.json')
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
for (const collection of ['sider', 'genbrugelige-sektioner', 'sideskabeloner', 'cases', 'medarbejdere', 'faq-spoergsmaal', 'tags', 'medier'] as const) {
  await payload.delete({ collection, where: { id: { exists: true } }, context, overrideAccess: true })
}

// ---------- Faste tekster ----------
const tekster = fs.existsSync(TEKSTER_FILE) ? (JSON.parse(fs.readFileSync(TEKSTER_FILE, 'utf8')).tekster as { navn: string; vaerdi: string; note?: string }[]) : []
await payload.updateGlobal({ slug: 'faste-tekster', data: { tekster }, context, overrideAccess: true })

// ---------- Cases (fra Case-gitteret på /inspiration/) ----------
// Kun de cases, der allerede står på websitet. Gitteret vælger dem bagefter fra samlingen, og websitet viser det samme.
type CaseItem = { customer: string; result?: string; hoverText?: string; href?: string; linkLabel?: string; image: Json }
let casesInFiles = 0
async function importCases(json: Record<string, Json>) {
  for (const block of json.blocks as Record<string, Json>[]) {
    if (block.type !== 'caseList') continue
    const ids: (number | string)[] = []
    for (const item of block.items as unknown as CaseItem[]) {
      casesInFiles++
      const image = await convert(item.image, SIDER_DIR, 'image', item.customer)
      const doc = await payload.create({
        collection: 'cases',
        data: { customer: item.customer, result: item.result, text: item.hoverText, href: item.href, linkLabel: item.linkLabel ?? 'Se casen', image } as never,
        context,
        overrideAccess: true,
      })
      ids.push(doc.id)
    }
    block.items = []
    block.fraSamling = ids as Json
  }
}

// ---------- Sideskabeloner ----------
// En kopi af en eksisterende sides opbygning, hvor teksterne er pladsholdere ([OVERSKRIFT]) og billederne er tomme.
const PH: Record<string, string> = {
  heading: '[OVERSKRIFT] **[NØGLEORD]**',
  eyebrow: '[LILLE OVERSKRIFT]',
  body: '[BRØDTEKST: 2-4 KORTE SÆTNINGER]',
  text: '[TEKST]',
  title: '[TITEL]',
  lead: '[INDLEDNING]',
  question: '[SPØRGSMÅL]',
  answer: '[SVAR]',
  intro: '[INTRO]',
  meta: '[LILLE TEKST]',
  label: '[KNAPTEKST]',
  formHeading: '[OVERSKRIFT PÅ FORMULAREN]',
  after: '[TEKST]',
}
const KEEP = new Set(['type', 'variant', 'kind', 'background', 'shape', 'size', 'href', 'primary', 'kicker', 'ratio', 'align'])
function placeholders(value: Json, key = ''): Json {
  if (Array.isArray(value)) return value.map((v) => placeholders(v, key))
  if (value && typeof value === 'object') {
    const obj = value as Record<string, Json>
    if ('alt' in obj && ('src' in obj || 'placeholder' in obj)) {
      const { src: _src, position: _pos, alt: _alt, placeholder: _ph, ...rest } = obj
      return { ...rest, alt: '[ALT-TEKST]', placeholder: '[BILLEDE]' }
    }
    return Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, placeholders(v, k)]))
  }
  if (typeof value === 'string' && !KEEP.has(key)) return PH[key] ?? (key === 'heading' ? PH.heading : `[${key.toUpperCase()}]`)
  return value
}
const SKABELONER = [
  { file: 'kundegaver.json', navn: 'Firmagaveside', beskrivelse: 'Opbygningen fra Kundegaver: top med billede, kort, proceslinje, FAQ og "Hvor vil du hen nu?".' },
  { file: 'krus-med-logo.json', navn: 'Produktside', beskrivelse: 'Opbygningen fra Krus med logo: produkt-top med formular, produkter, delt bånd, FAQ og "Hvor vil du hen nu?". Husk tags i højre side.' },
]

// ---------- Sider ----------
const files = fs.readdirSync(SIDER_DIR).filter((f) => f.endsWith('.json')).sort()
let blocksInFiles = 0
for (const t of SKABELONER) {
  const json = JSON.parse(fs.readFileSync(path.join(SIDER_DIR, t.file), 'utf8')) as Record<string, Json>
  const blocks = (await convert(placeholders(json.blocks), SIDER_DIR, 'blocks')) as unknown[]
  await payload.create({
    collection: 'sideskabeloner',
    data: { navn: t.navn, beskrivelse: t.beskrivelse, blocks, _status: 'published' } as never,
    draft: false,
    context,
    overrideAccess: true,
  })
}
for (const file of files) {
  const json = JSON.parse(fs.readFileSync(path.join(SIDER_DIR, file), 'utf8')) as Record<string, Json>
  const slug = file.replace(/\.json$/, '')
  blocksInFiles += (json.blocks as Json[]).length
  await importCases(json)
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

// ---------- Medarbejdere ----------
// Personerne flyttes til samlingen; Site beholder grupperne (navn og rækkefølge).
const site = JSON.parse(fs.readFileSync(SITE_FILE, 'utf8')) as Record<string, Json>
let peopleInFiles = 0
let order = 0
for (const group of site.staff as { title: string; people: Record<string, Json>[] }[]) {
  for (const person of group.people) {
    peopleInFiles++
    order += 10
    const data = (await convert(person, path.dirname(SITE_FILE), '', String(person.name))) as Record<string, unknown>
    await payload.create({ collection: 'medarbejdere', data: { ...data, gruppe: group.title, raekkefoelge: order } as never, context, overrideAccess: true })
  }
  group.people = []
}

// ---------- Site ----------
const siteData = (await convert(site, path.dirname(SITE_FILE), '', 'MarkOn')) as Record<string, unknown>
await payload.updateGlobal({ slug: 'site', data: { ...siteData, _status: 'published' } as never, draft: false, context, overrideAccess: true })
console.log('Site: menu, kontakt, footer og medarbejdere')

// ---------- Optælling ----------
const pages = await payload.find({ collection: 'sider', limit: 0, depth: 0, overrideAccess: true, pagination: false })
const blocksInPayload = pages.docs.reduce((n, d) => n + ((d as { blocks?: unknown[] }).blocks?.length ?? 0), 0)
const mediaCount = await payload.count({ collection: 'medier', overrideAccess: true })
const uniqueFiles = mediaIds.size

const count = async (collection: 'medarbejdere' | 'cases' | 'sideskabeloner') => (await payload.count({ collection, overrideAccess: true })).totalDocs
const fasteTekster = ((await payload.findGlobal({ slug: 'faste-tekster', overrideAccess: true })).tekster ?? []).length
const rows = [
  ['Sider', files.length, pages.totalDocs],
  ['Sektioner (blokke)', blocksInFiles, blocksInPayload],
  ['Billeder (unikke filer)', uniqueFiles, mediaCount.totalDocs],
  ['Medarbejdere', peopleInFiles, await count('medarbejdere')],
  ['Cases', casesInFiles, await count('cases')],
  ['Faste tekster', tekster.length, fasteTekster],
  ['Sideskabeloner', SKABELONER.length, await count('sideskabeloner')],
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
