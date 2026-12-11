/*
 * Opretter nye sider fra repoet i Payload, når CMS'et allerede har indhold (importen kører kun første gang).
 *   - siderne står i scripts/nye-sider.json (filnavnet i src/content/sider uden .json, fx "tyggegummi")
 *   - en side oprettes kun, hvis ingen side (udgivet eller kladde) har dens URL, så redigeret indhold aldrig overskrives
 *   - siden bliver udgivet, får oversiden ud fra URL'en og automatiske brødkrummer, hvis de giver de samme som i filen
 *   - billeder genbruges fra Medier, hvis en fil med samme navn findes; ellers uploades de
 * Netlify-buildet af CMS'et kører den efter migrationerne (`npm run opret-nye-sider`). Websitet bygges ikke af scriptet:
 * tryk "Trigger deploy" på markon-dk (eller offentliggør en side) bagefter.
 * Slettes en af siderne i CMS'et, så fjern den også fra nye-sider.json, ellers oprettes den igen ved næste CMS-build.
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
const LISTE = path.join(dirname, 'nye-sider.json')
const IMAGE_RE = /\.(jpe?g|png|webp|gif|avif|svg)$/i
const context = { skipBuildHook: true, ingenAktivitet: true }
const kindToBlock = Object.fromEntries(Object.entries(heroMediaKinds).map(([block, kind]) => [kind, block]))

type Json = null | boolean | number | string | Json[] | { [key: string]: Json }
type Crumb = { label: string; href?: string }

const navne = JSON.parse(fs.readFileSync(LISTE, 'utf8')) as string[]
if (navne.length === 0) {
  console.log('Nye sider: ingen på listen.')
  process.exit(0)
}

const payload = await getPayload({ config })

// ---------- Billeder: genbrug efter filnavn, ellers upload ----------
const mediaIds = new Map<string, Promise<number | string>>()
function mediaFor(absPath: string, altHint?: string): Promise<number | string> {
  let pending = mediaIds.get(absPath)
  if (!pending) {
    if (!fs.existsSync(absPath)) throw new Error(`Billedet findes ikke: ${absPath}`)
    const filename = path.basename(absPath)
    pending = (async () => {
      const found = await payload.find({ collection: 'medier', where: { filename: { equals: filename } }, limit: 1, depth: 0, overrideAccess: true })
      if (found.docs[0]) return found.docs[0].id
      const alt = (altHint && altHint.trim()) || filename.replace(IMAGE_RE, '')
      const doc = await payload.create({ collection: 'medier', data: { alt }, filePath: absPath, context, overrideAccess: true })
      console.log(`  Billede uploadet: ${filename}`)
      return doc.id
    })()
    mediaIds.set(absPath, pending)
  }
  return pending
}

const isImagePath = (v: Json): v is string => typeof v === 'string' && IMAGE_RE.test(v) && v.startsWith('.')

// Samme omsætning fra JSON til Payload som i scripts/import.ts.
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
    if (key === 'media' && typeof obj.kind === 'string') {
      const { kind, ...rest } = out
      return [{ blockType: kindToBlock[kind as string], ...rest }]
    }
    return out
  }
  return value
}

const crumbsKey = (c: { label?: string | null; href?: string | null }[] | null | undefined) =>
  JSON.stringify((c ?? []).map((x) => [x.label ?? '', x.href ?? null]))

const findByUrl = async (url: string) =>
  (await payload.find({ collection: 'sider', where: { url: { equals: url } }, limit: 1, depth: 0, draft: true, overrideAccess: true })).docs[0] as
    | { id: number | string; url: string; titel: string }
    | undefined

let oprettet = 0
for (const navn of navne) {
  const file = path.join(SIDER_DIR, `${navn}.json`)
  if (!fs.existsSync(file)) throw new Error(`Nye sider: ${navn}.json findes ikke i src/content/sider.`)
  const json = JSON.parse(fs.readFileSync(file, 'utf8')) as Record<string, Json>
  const url = String(json.url)
  if (await findByUrl(url)) {
    console.log(`Nye sider: ${url} findes allerede i Payload og røres ikke.`)
    continue
  }
  const data = (await convert(json, SIDER_DIR)) as Record<string, unknown>
  const crumbs = (json.breadcrumbs as Crumb[] | undefined) ?? []
  const titel = crumbs.at(-1)?.label ?? String((json.seo as { title?: string } | undefined)?.title ?? navn).split(' | ')[0]
  const parts = url.split('/').filter(Boolean)
  const parent = parts.length > 1 ? await findByUrl(`/${parts.slice(0, -1).join('/')}/`) : undefined
  const auto = !!parent && crumbsKey([{ label: 'Forside', href: '/' }, { label: parent.titel, href: parent.url }, { label: titel }]) === crumbsKey(crumbs)
  await payload.create({
    collection: 'sider',
    data: { ...data, titel, slug: navn, ...(parent ? { overside: parent.id } : {}), autoBrodkrummer: auto, _status: 'published' } as never,
    draft: false,
    context,
    overrideAccess: true,
  })
  oprettet++
  console.log(`Nye sider: ${url} oprettet og udgivet (${(json.blocks as Json[]).length} sektioner${parent ? `, overside ${parent.url}` : ''}).`)
}
if (oprettet > 0) console.log(`Nye sider: ${oprettet} oprettet. Byg websitet (markon-dk → Trigger deploy), så de kommer med.`)
process.exit(0)
