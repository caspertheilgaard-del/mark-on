/*
 * Lægger billeder og filer, der mangler i lageret (S3), op igen fra repoet (Medier og Filer).
 *
 * Billeder i Medier, hvis fil ikke findes i lageret, giver 404, og så kan websitet ikke bygges fra CMS'et
 * ("Kunne ikke hente billedet …"). Importen fra repoet lagde billederne i Medier med samme filnavn som i
 * src/assets/ og public/, så de kan findes der igen.
 *   - kun filer, der mangler i lageret, uploades; findes de, røres de ikke
 *   - har filen i repoet en anden størrelse end i Medier (fx en ny version i højere opløsning), opdateres
 *     størrelse, bredde og højde i Medier, så de passer med filen
 *   - findes filen ikke i repoet, skrives det i loggen (upload den i Payload → Medier i hånden)
 * Scriptet stopper aldrig buildet: går noget galt, skrives det i loggen.
 * Netlify-buildet af CMS'et kører den i produktion (`npm run reparer-medier`), kun når S3 er sat op: først (så de
 * andre scripts kan bruge filerne) og til sidst, fordi uploads fra scriptene i buildet ikke altid når frem til lageret
 * (16. december manglede 6 af 11 nye billeder og en video efter buildet).
 */
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { HeadObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3'
import sharp from 'sharp'
import { getPayload } from 'payload'
import config from '../src/payload.config'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(dirname, '..', '..')
const KILDER = ['src/assets', 'public'].map((d) => path.join(ROOT, d))
const { S3_BUCKET, S3_ENDPOINT, S3_REGION, S3_ACCESS_KEY_ID, S3_SECRET_ACCESS_KEY } = process.env

if (!S3_BUCKET || !S3_ENDPOINT || !S3_ACCESS_KEY_ID || !S3_SECRET_ACCESS_KEY) {
  console.log('Medier: S3 er ikke sat op; intet at reparere.')
  process.exit(0)
}

/** Alle filer i repoets billedmapper efter filnavn. */
function filerIRepo(): Map<string, string> {
  const ud = new Map<string, string>()
  const gaa = (dir: string) => {
    if (!fs.existsSync(dir)) return
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name)
      if (e.isDirectory()) gaa(p)
      else if (!ud.has(e.name)) ud.set(e.name, p)
    }
  }
  KILDER.forEach(gaa)
  return ud
}

try {
  const s3 = new S3Client({
    endpoint: S3_ENDPOINT,
    region: S3_REGION,
    forcePathStyle: true,
    credentials: { accessKeyId: S3_ACCESS_KEY_ID, secretAccessKey: S3_SECRET_ACCESS_KEY },
  })
  const findes = async (key: string) => {
    try {
      await s3.send(new HeadObjectCommand({ Bucket: S3_BUCKET, Key: key }))
      return true
    } catch (e) {
      const status = (e as { $metadata?: { httpStatusCode?: number } }).$metadata?.httpStatusCode
      if (status === 404 || (e as Error).name === 'NotFound') return false
      throw e
    }
  }

  const payload = await getPayload({ config })
  const repo = filerIRepo()
  // Medier (billeder) og Filer (fx videoer og kataloger). Kun billeder får bredde og højde.
  for (const samling of ['medier', 'filer'] as const) {
    const { docs } = await payload.find({ collection: samling, limit: 0, pagination: false, depth: 0, overrideAccess: true })
    const navn = samling === 'medier' ? 'Medier' : 'Filer'
    let lagtOp = 0
    const mangler: string[] = []
    for (const doc of docs as unknown as { id: number; filename?: string; mimeType?: string; filesize?: number }[]) {
      if (!doc.filename || (await findes(doc.filename))) continue
      const kilde = repo.get(doc.filename)
      if (!kilde) {
        mangler.push(doc.filename)
        continue
      }
      const data = fs.readFileSync(kilde)
      await s3.send(new PutObjectCommand({ Bucket: S3_BUCKET, Key: doc.filename, Body: data, ContentType: doc.mimeType || undefined }))
      if (doc.filesize !== data.length) {
        const meta = samling === 'medier' ? await sharp(data).metadata() : undefined
        await payload.update({
          collection: samling,
          id: doc.id,
          data: { filesize: data.length, ...(meta?.width && meta?.height ? { width: meta.width, height: meta.height } : {}) } as never,
          context: { skipBuildHook: true, ingenAktivitet: true },
          overrideAccess: true,
        })
      }
      lagtOp++
      console.log(`${navn}: ${doc.filename} manglede i lageret og er lagt op igen fra ${path.relative(ROOT, kilde)}.`)
    }
    if (lagtOp) console.log(`${navn}: ${lagtOp} filer lagt op igen. Byg websitet (markon-dk → Trigger deploy) bagefter.`)
    if (mangler.length) console.log(`${navn}: ${mangler.length} filer mangler både i lageret og i repoet; upload dem i Payload → ${navn} igen: ${mangler.join(', ')}`)
    if (!lagtOp && !mangler.length) console.log(`${navn}: alle ${docs.length} filer findes i lageret.`)
  }
} catch (e) {
  console.log(`Medier og filer: kunne ikke tjekke lageret (${(e as Error).message}). Buildet fortsætter.`)
}
process.exit(0)
