/*
 * Læser websitets zod-skema (src/content.config.ts) og skriver de felter, som websitet kræver,
 * til cms/src/blocks/paakraevet.json. CMS'et bruger filen til at kræve de samme felter, før en
 * side eller Site kan offentliggøres. Så kan en udgivet side aldrig vælte websitets build.
 *
 *   npm run felter          skriv filen igen (efter ændringer i content.config.ts)
 *   npm run felter:tjek     fejl, hvis filen ikke passer til skemaet (kører i CMS-buildet)
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { z } from 'zod'
import { collections } from '../../../src/content.config'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const OUT = path.resolve(dirname, '../../src/blocks/paakraevet.json')

// Lister, som Astro-loaderen beholder, selv når de er tomme (KEEP_EMPTY i src/lib/payload-loader.ts)
const KEEP_EMPTY = new Set(['body', 'blocks'])
// Toppens billede: zod `kind` -> Payload-blok (heroMediaKinds i cms/src/blocks)
const KIND_TO_BLOCK: Record<string, string> = { image: 'heroImage', swap: 'heroSwap', collage: 'heroCollage', pair: 'heroPair', video: 'heroVideo' }

type Spec = { [field: string]: Node }
/** always: skal altid udfyldes. ifFilled: skal udfyldes, når noget andet i samme gruppe er udfyldt. */
type Node = { mode?: 'always' | 'ifFilled'; fields?: Spec; blocks?: Record<string, Spec> }

type Def = { type: string; [k: string]: any }
const def = (s: any): Def => s._zod.def

/** Pakker optional/default/nullable ud. optional = websitet klarer sig uden værdien. */
function unwrap(s: any): { s: any; optional: boolean } {
  let optional = false
  for (;;) {
    const d = def(s)
    if (d.type === 'optional' || d.type === 'default' || d.type === 'nullable' || d.type === 'prefault') { optional = true; s = d.innerType; continue }
    if (d.type === 'pipe') { s = d.in; continue }
    if (d.type === 'lazy') { s = d.getter(); continue }
    return { s, optional }
  }
}

function objectSpec(shape: Record<string, any>, inOptionalGroup: boolean, skip: string[] = []): Spec {
  const spec: Spec = {}
  for (const [key, raw] of Object.entries(shape)) {
    if (skip.includes(key)) continue
    const node = fieldNode(key, raw, inOptionalGroup)
    if (node) spec[key] = node
  }
  return spec
}

function fieldNode(key: string, raw: any, inOptionalGroup: boolean): Node | undefined {
  const { s, optional } = unwrap(raw)
  const d = def(s)
  const node: Node = {}
  if (!optional) node.mode = inOptionalGroup ? 'ifFilled' : 'always'

  if (d.type === 'object') {
    // Et valgfrit objekt (fx en knap) må være tomt, men er det udfyldt, skal dets påkrævede felter med.
    const fields = objectSpec(d.shape, optional || inOptionalGroup)
    if (Object.keys(fields).length) node.fields = fields
    if (!optional && !inOptionalGroup) delete node.mode // en gruppe i Payload er der altid
  } else if (d.type === 'array') {
    if (KEEP_EMPTY.has(key)) delete node.mode
    const item = unwrap(d.element).s
    const id = def(item)
    if (id.type === 'object') {
      const fields = objectSpec(id.shape, false)
      if (Object.keys(fields).length) node.fields = fields
    } else if (id.type === 'union' && key === 'blocks') {
      node.blocks = unionBlocks(id, 'type', (v) => v)
    }
    // Lister af tekster/billeder: rækkerne har allerede deres eget påkrævede felt i Payload.
  } else if (d.type === 'union' && key === 'media') {
    node.blocks = unionBlocks(d, 'kind', (v) => KIND_TO_BLOCK[v] ?? v)
  }
  return node.mode || node.fields || node.blocks ? node : undefined
}

function unionBlocks(d: Def, discriminator: string, toSlug: (v: string) => string): Record<string, Spec> {
  const out: Record<string, Spec> = {}
  for (const opt of d.options) {
    const od = def(unwrap(opt).s)
    const lit = def(unwrap(od.shape[discriminator]).s)
    const value = String(lit.values?.[0] ?? lit.value)
    out[toSlug(value)] = objectSpec(od.shape, false, [discriminator])
  }
  return Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)))
}

const imageStub = () => z.string()
const pageSchema = (collections.sider as any).schema({ image: imageStub })
const siteSchema = (collections.site as any).schema({ image: imageStub })
const result = {
  _note: 'Laves af cms/scripts/felter/generer.ts ud fra src/content.config.ts. Ret ikke i hånden: kør `npm run felter` i cms/.',
  sider: objectSpec(def(unwrap(pageSchema).s).shape, false, ['url']),
  // aiBilleder sættes af payload-loader (fra Medier), ikke i Site i CMS'et.
  site: objectSpec(def(unwrap(siteSchema).s).shape, false, ['aiBilleder']),
}
const json = JSON.stringify(result, null, 2) + '\n'

if (process.argv.includes('--tjek')) {
  const current = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : ''
  if (current !== json) {
    console.error('cms/src/blocks/paakraevet.json passer ikke til src/content.config.ts. Kør `npm run felter` i cms/ og commit filen.')
    process.exit(1)
  }
  const { siderMangler } = await import('../../src/collections/Sider')
  const { siteMangler } = await import('../../src/globals/Site')
  const mangler = [...siderMangler.map((p) => `sider: ${p}`), ...siteMangler.map((p) => `site: ${p}`)]
  if (mangler.length) {
    console.error(`Felter, som websitet kræver, men som ikke findes i CMS'et:\n  ${mangler.join('\n  ')}`)
    process.exit(1)
  }
  console.log('Påkrævede felter i CMS\'et passer til websitets skema.')
} else {
  fs.writeFileSync(OUT, json)
  console.log(`Skrev ${path.relative(process.cwd(), OUT)}`)
}
