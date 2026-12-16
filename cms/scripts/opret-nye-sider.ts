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
import { lavKonverter, type Json } from './lib/json-til-payload'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(dirname, '..', '..')
const SIDER_DIR = path.join(ROOT, 'src/content/sider')
const LISTE = path.join(dirname, 'nye-sider.json')
const context = { skipBuildHook: true, ingenAktivitet: true }

type Crumb = { label: string; href?: string }

const navne = JSON.parse(fs.readFileSync(LISTE, 'utf8')) as string[]
if (navne.length === 0) {
  console.log('Nye sider: ingen på listen.')
  process.exit(0)
}

const payload = await getPayload({ config })

// Samme omsætning fra JSON til Payload som i scripts/import.ts (billeder genbruges efter filnavn, ellers uploades de).
const convert = lavKonverter(payload, context)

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
