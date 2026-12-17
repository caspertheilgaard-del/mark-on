/*
 * Lægger CMS-ændringerne fra repoet ind i Payload (cms/aendringer/*.json, formatet står i cms/aendringer/README.md).
 *
 *   - en værdi rettes kun, hvis den stadig står som "fra"; står den som "til", er den allerede rettet, og står den
 *     som noget tredje, har nogen rettet den i CMS'et, og så røres den ikke (konflikt i loggen)
 *   - en fil, der er lagt ind uden konflikter, noteres i Aktivitet (samling "cms-aendringer") og springes over
 *     ved senere builds, så en redaktør kan ændre værdien tilbage uden at repoet overskriver den igen
 *   - sider og Site udgives med rettelsen; har siden en kladde, der ikke er udgivet, får kladden samme rettelse
 * Netlify-buildet af CMS'et kører den i produktion efter opret-nye-sider (`npm run anvend-aendringer`), aldrig i
 * deploy previews. Websitet bygges ikke af scriptet: tryk "Trigger deploy" på markon-dk bagefter.
 */
import path from 'path'
import { fileURLToPath } from 'url'
import { getPayload, type Where } from 'payload'
import config from '../src/payload.config'
import { lavKonverter, type Json } from './lib/json-til-payload'
// Rent JavaScript (typer i JSDoc), så det også kan bruges af websitets PR-tjek uden at bygge noget.
import { anvend, CASE_FELTER, FLYT_TIL_CASES, laesAendringer, maalTekst, parseSti, valider } from '../../scripts/cms-aendringer.mjs'

type Aendring = { handling: string; side?: string; site?: true; medarbejder?: string; case?: string; felt?: string; [k: string]: unknown }
type Fil = { fil: string; data: { beskrivelse: string; aendringer: Aendring[] } }
type Resultat = { status: 'udfoert' | 'allerede' | 'konflikt'; besked: string }
type Doc = Record<string, unknown> & { id?: number | string; _status?: string }

const dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(dirname, '..', '..')
const DIR = path.join(ROOT, 'cms/aendringer')
const SIDER_DIR = path.join(ROOT, 'src/content/sider')
const SITE_DIR = path.join(ROOT, 'src/content/site')
const SAMLING = 'cms-aendringer'
const context = { skipBuildHook: true, ingenAktivitet: true }

const filer = laesAendringer(DIR) as Fil[]
const fejl = filer.flatMap(({ fil, data }) => valider(fil, data) as string[])
if (fejl.length) {
  console.error(`CMS-ændringer: ${fejl.length} fejl i cms/aendringer/:\n- ${fejl.join('\n- ')}`)
  process.exit(1)
}
if (filer.length === 0) {
  console.log('CMS-ændringer: ingen filer i cms/aendringer/.')
  process.exit(0)
}

const payload = await getPayload({ config })
const convert = lavKonverter(payload, context)
const opslag = lavKonverter(payload, context, { kunOpslag: true })
const konverter = (baseDir: string) => (v: unknown, noegle: string) => convert(v as Json, baseDir, noegle)
const sammenlign = (baseDir: string) => (v: unknown, noegle: string) => opslag(v as Json, baseDir, noegle)

/** Det øverste felt, en ændring rører (det, der skal gemmes). */
const topfelt = (a: Aendring) => (a.handling === 'saet' ? parseSti(a.felt as string)[0].navn : 'blocks') as string

const erLagtInd = async (fil: string) =>
  (await payload.count({ collection: 'aktivitet' as never, where: { and: [{ samling: { equals: SAMLING } }, { dokument: { equals: fil } }] } as never, overrideAccess: true })).totalDocs > 0

const udenMeta = (d: Doc) => Object.fromEntries(Object.entries(d).filter(([k]) => !['id', 'createdAt', 'updatedAt', 'globalType'].includes(k)))

/** Læg ændringerne på et dokument med kladder (side eller Site): den udgivne version og en evt. nyere kladde. */
async function medKladde(
  hent: (draft: boolean) => Promise<Doc | undefined>,
  gem: (data: Doc, draft: boolean) => Promise<unknown>,
  aendringer: Aendring[],
  baseDir: string,
): Promise<Resultat[]> {
  const udgivet = await hent(false)
  if (!udgivet) return aendringer.map(() => ({ status: 'konflikt', besked: 'findes ikke (eller er ikke udgivet) i CMS\'et.' }))
  const kladde = await hent(true)
  const harKladde = !!kladde && kladde._status === 'draft'
  const res: Resultat[] = []
  for (const a of aendringer) res.push(await anvend(udgivet, a, konverter(baseDir), sammenlign(baseDir)))
  if (!res.some((r) => r.status === 'udfoert')) return res
  // Hele dokumentet gemmes: Payload lægger ellers data oven på den nyeste kladde og ville udgive kladden med.
  await gem({ ...udenMeta(udgivet), _status: 'published' }, false)
  if (harKladde) {
    for (const a of aendringer) await anvend(kladde, a, konverter(baseDir), sammenlign(baseDir))
    await gem({ ...udenMeta(kladde), _status: 'draft' }, true)
  }
  return res
}

async function kør(a: Aendring[], maal: Aendring): Promise<Resultat[]> {
  if (maal.side !== undefined) {
    const find = async (draft: boolean) =>
      (await payload.find({ collection: 'sider', where: { url: { equals: maal.side } }, limit: 1, depth: 0, draft, overrideAccess: true })).docs[0] as unknown as Doc | undefined
    let id: number | string | undefined
    return medKladde(
      async (draft) => {
        const d = await find(draft)
        id ??= d?.id
        return d
      },
      (data, draft) => payload.update({ collection: 'sider', id: id!, data: data as never, draft, context, overrideAccess: true, depth: 0 }),
      a,
      SIDER_DIR,
    )
  }
  if (maal.site === true) {
    return medKladde(
      async (draft) => (await payload.findGlobal({ slug: 'site', draft, depth: 0, overrideAccess: true })) as unknown as Doc,
      (data, draft) => payload.updateGlobal({ slug: 'site', data: data as never, draft, context, overrideAccess: true, depth: 0 }),
      a,
      SITE_DIR,
    )
  }
  // Medarbejdere og cases har ingen kladder: kun de rettede felter gemmes.
  const erCase = maal.case !== undefined
  const samling = erCase ? 'cases' : 'medarbejdere'
  const where: Where = erCase ? { customer: { equals: maal.case } } : { name: { equals: maal.medarbejder } }
  const hits = (await payload.find({ collection: samling, where, limit: 2, depth: 0, overrideAccess: true })).docs as unknown as Doc[]
  if (erCase && hits.length === 0) {
    // Casen er ikke i samlingen Cases: så står kortet direkte i Case-gitteret på en side (sådan importen lagde dem).
    const sider = (await payload.find({ collection: 'sider', limit: 0, pagination: false, depth: 0, overrideAccess: true })).docs as unknown as Doc[]
    const med = sider.filter((s) =>
      ((s.blocks as Doc[] | undefined) ?? []).some((b) => b.blockType === 'caseList' && ((b.items as Doc[] | undefined) ?? []).some((x) => x.customer === maal.case)),
    )
    if (med.length === 1) {
      const paaSiden = a.map((x) => ({ ...x, case: undefined, side: med[0].url as string, felt: `blocks[type=caseList].items[customer=${maal.case}].${x.felt}` }))
      return kør(paaSiden, paaSiden[0])
    }
  }
  if (hits.length !== 1) return a.map(() => ({ status: 'konflikt', besked: `${hits.length ? 'flere' : 'ingen'} ${erCase ? 'cases' : 'medarbejdere'} med "${maal.case ?? maal.medarbejder}" i CMS'et.` }))
  const doc = hits[0]
  // En case skrives med JSON-filens feltnavne (fx hoverText); i samlingen hedder nogle af dem noget andet (text).
  const oversat = a.map((x) => {
    if (!erCase || typeof x.felt !== 'string') return x
    const [forste, ...rest] = x.felt.split('.')
    const navn = (CASE_FELTER as Record<string, string>)[forste] ?? forste
    return { ...x, felt: [navn, ...rest].join('.') }
  })
  const baseDir = erCase ? SIDER_DIR : SITE_DIR
  const res: Resultat[] = []
  for (const x of oversat) res.push(await anvend(doc, x, konverter(baseDir), sammenlign(baseDir)))
  const felter = [...new Set(oversat.filter((_, i) => res[i].status === 'udfoert').map(topfelt))]
  if (felter.length) {
    await payload.update({ collection: samling, id: doc.id!, data: Object.fromEntries(felter.map((k) => [k, doc[k]])) as never, context, overrideAccess: true, depth: 0 })
  }
  return res
}

/*
 * flyt-til-cases: casen skrevet direkte i Case-mosaikken og Case-gitteret flyttes til samlingen Cases.
 *  - Casen oprettes i Cases ud fra kortet i Case-gitteret (kunde, resultat, tekst, link, linktekst, billede), eller
 *    ud fra mosaikken, hvis den kun står dér. Findes kunden allerede i Cases, bruges den.
 *  - På hver side fjernes kortet fra sektionen, og casen sættes sidst i sektionens "Cases fra samlingen". Websitet viser
 *    først cases fra samlingen og så dem, der er skrevet direkte, så rækkefølgen kun holder, når kortet er det første
 *    af dem, der er skrevet direkte. Ellers er det en konflikt (flyt casene i den rækkefølge, de står).
 *  - Siderne udgives med ændringen; en nyere kladde får samme ændring.
 */
const erKortet = (type: unknown, x: Doc, kunde: string) => (type === 'caseList' ? x.customer === kunde : type === 'cases' ? x.title === kunde : false)
const udenId = (v: unknown): unknown =>
  Array.isArray(v) ? v.map(udenId) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).filter(([k]) => k !== 'id').map(([k, x]) => [k, udenId(x)])) : v
const relId = (v: unknown) => (v && typeof v === 'object' ? (v as Doc).id : v)

/** Flyt kortet i sidens sektioner. Returnerer null, hvis siden ikke har kortet, ellers en fejltekst eller den nye side. */
function flytPaaSiden(doc: Doc, kunde: string, caseId: number | string): { doc: Doc } | { fejl: string } | null {
  let fundet = false
  const blocks = ((doc.blocks as Doc[] | undefined) ?? []).map((b) => {
    if (b.blockType !== 'cases' && b.blockType !== 'caseList') return b
    const items = (b.items as Doc[] | undefined) ?? []
    const i = items.findIndex((x) => erKortet(b.blockType, x, kunde))
    if (i < 0) return b
    fundet = true
    if (i > 0) throw new Error(`"${kunde}" er ikke det første kort skrevet direkte i ${b.blockType === 'cases' ? 'Case-mosaikken' : 'Case-gitteret'} på ${doc.url}. Flyt casene i den rækkefølge, de står.`)
    const fra = ((b.fraSamling as unknown[] | undefined) ?? []).map(relId)
    return { ...b, items: items.filter((_, j) => j !== i), fraSamling: fra.includes(caseId) ? fra : [...fra, caseId] }
  })
  return fundet ? { doc: { ...doc, blocks } } : null
}

async function flytTilCases(kunde: string): Promise<Resultat> {
  const alle = async (draft: boolean) =>
    (await payload.find({ collection: 'sider', limit: 0, pagination: false, depth: 0, draft, overrideAccess: true })).docs as unknown as Doc[]
  const udgivne = (await alle(false)).filter((s) => s._status === 'published')
  const kort = (type: string) =>
    udgivne.flatMap((s) => ((s.blocks as Doc[] | undefined) ?? []).filter((b) => b.blockType === type).flatMap((b) => ((b.items as Doc[] | undefined) ?? []).filter((x) => erKortet(type, x, kunde))))
  const gitter = kort('caseList')
  const mosaik = kort('cases')
  const eksisterende = (await payload.find({ collection: 'cases', where: { customer: { equals: kunde } }, limit: 2, depth: 0, overrideAccess: true })).docs as unknown as Doc[]
  if (eksisterende.length > 1) return { status: 'konflikt', besked: `flere cases med kunden "${kunde}" i Cases.` }
  if (!eksisterende.length && !gitter.length && !mosaik.length) return { status: 'konflikt', besked: `"${kunde}" står hverken i Cases eller i en Case-mosaik eller et Case-gitter.` }
  if (!gitter.length && !mosaik.length) return { status: 'allerede', besked: `"${kunde}" ligger i Cases og står ikke længere direkte på siderne.` }
  let caseDoc = eksisterende[0]
  if (!caseDoc) {
    const g = gitter[0]
    const m = mosaik[0]
    const kilde = g ?? m
    const data = g
      ? { customer: kunde, result: g.result ?? undefined, text: g.hoverText ?? m?.text ?? undefined, href: g.href ?? m?.href ?? undefined, linkLabel: g.linkLabel ?? 'Se casen', image: udenId(g.image ?? m?.image) }
      : { customer: kunde, text: m.text ?? undefined, href: m.href ?? undefined, image: udenId(m.image) }
    if (!kilde) return { status: 'konflikt', besked: 'intet kort at oprette casen ud fra.' }
    caseDoc = (await payload.create({ collection: 'cases', data: data as never, context, overrideAccess: true, depth: 0 })) as unknown as Doc
  }
  const linjer: string[] = []
  for (const udgivet of udgivne) {
    const ny = flytPaaSiden(udgivet, kunde, caseDoc.id!)
    if (!ny) continue
    if ('fejl' in ny) return { status: 'konflikt', besked: ny.fejl }
    // Hele siden gemmes: Payload lægger ellers data oven på den nyeste kladde og ville udgive kladden med.
    await payload.update({ collection: 'sider', id: udgivet.id!, data: { ...udenMeta(ny.doc), _status: 'published' } as never, draft: false, context, overrideAccess: true, depth: 0 })
    const kladde = (await payload.findByID({ collection: 'sider', id: udgivet.id!, draft: true, depth: 0, overrideAccess: true })) as unknown as Doc
    if (kladde?._status === 'draft') {
      const nyKladde = flytPaaSiden(kladde, kunde, caseDoc.id!)
      if (nyKladde && 'doc' in nyKladde) await payload.update({ collection: 'sider', id: udgivet.id!, data: { ...udenMeta(nyKladde.doc), _status: 'draft' } as never, draft: true, context, overrideAccess: true, depth: 0 })
    }
    linjer.push(String(udgivet.url))
  }
  return { status: 'udfoert', besked: `ligger nu i Cases og vælges fra samlingen på ${linjer.join(', ')}.` }
}

const maalNoegle = (a: Aendring) => JSON.stringify([a.side ?? null, a.site ?? null, a.medarbejder ?? null, a.case ?? null, a.handling === FLYT_TIL_CASES])
let udfoert = 0
let konflikter = 0
let tidligere = 0
for (const { fil, data } of filer) {
  if (await erLagtInd(fil)) {
    tidligere++
    continue
  }
  // Ændringer på samme mål gemmes samlet, i filens rækkefølge.
  const grupper = new Map<string, Aendring[]>()
  for (const a of data.aendringer) grupper.set(maalNoegle(a), [...(grupper.get(maalNoegle(a)) ?? []), a])
  const linjer: string[] = []
  let filKonflikt = false
  for (const gruppe of grupper.values()) {
    let res: Resultat[]
    try {
      res = gruppe[0].handling === FLYT_TIL_CASES ? await Promise.all(gruppe.map((a) => flytTilCases(a.case as string))) : await kør(gruppe, gruppe[0])
    } catch (e) {
      res = gruppe.map(() => ({ status: 'konflikt', besked: `kunne ikke gemmes: ${(e as Error).message}` }))
    }
    res.forEach((r, i) => {
      if (r.status === 'udfoert') udfoert++
      if (r.status === 'konflikt') filKonflikt = true
      linjer.push(`${r.status === 'konflikt' ? 'KONFLIKT' : r.status === 'udfoert' ? 'rettet' : 'allerede rettet'}: ${maalTekst(gruppe[i])}: ${r.besked}`)
    })
  }
  console.log(`CMS-ændringer: ${fil} (${data.beskrivelse})`)
  for (const l of linjer) console.log(`  ${l}`)
  if (filKonflikt) {
    konflikter++
    console.log('  Filen prøves igen ved næste CMS-build. Ret konflikten i CMS\'et i hånden, eller slet filen i repoet, hvis den ikke skal bruges.')
    continue
  }
  await payload.create({
    collection: 'aktivitet' as never,
    data: {
      beskrivelse: `CMS-ændring fra repoet: ${data.beskrivelse}`.slice(0, 500),
      hvem: 'Repoet (cms/aendringer)',
      handling: 'aendret',
      samling: SAMLING,
      dokument: fil,
      felter: linjer.join(' · ').slice(0, 1000),
    } as never,
    overrideAccess: true,
    context,
  })
}
if (tidligere > 0) console.log(`CMS-ændringer: ${tidligere} ${tidligere === 1 ? 'fil er' : 'filer er'} lagt ind tidligere og springes over.`)
if (udfoert > 0) console.log(`CMS-ændringer: ${udfoert} rettelser lagt ind. Byg websitet (markon-dk → Trigger deploy), så de kommer med.`)
if (konflikter > 0) console.log(`CMS-ændringer: ${konflikter} ${konflikter === 1 ? 'fil' : 'filer'} med konflikter (se ovenfor).`)
process.exit(0)
