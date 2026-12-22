import fs from 'fs/promises'
import { APIError, type CollectionBeforeOperationHook } from 'payload'
import sharp, { type Metadata } from 'sharp'

/*
 * Tjek og nedskalering af billeder, når de uploades til Medier (før Payload gemmer filen).
 *
 * - Mindste bredde: MIN_BREDDE px. Smallere billeder afvises med en dansk fejl. Grænsen er sat lavt,
 *   fordi portrætterne på websitet er 232-360 px (de vises højst 190 px brede). SVG tjekkes ikke.
 *   Om et billede er stort nok til netop det sted, det bruges, står som advarsel ved feltet (BilledFormat).
 * - Nedskalering: er den længste side over MAX_SIDE px, skaleres billedet ned (aldrig op) og gemmes
 *   igen i samme format (jpg, png, webp, avif) med fornuftig komprimering. Mindre billeder røres ikke og
 *   er byte for byte som den uploadede fil, så websitets loader stadig genkender importens billeder
 *   (src/assets/images, samme navn og størrelse). Derfor bruges ikke Payloads resizeOptions, som
 *   gemmer alle billeder igen.
 */

export const MIN_BREDDE = 200
export const MAX_SIDE = 2560
/** Største fil i Filer (video og PDF). Supabase tager imod højst 50 MB pr. fil på gratisplanen. */
export const FIL_MAX_MB = 50

const TJEKKES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif', 'image/tiff'])
const SKALERES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/avif'])

export const billedTjek: CollectionBeforeOperationHook = async ({ args, operation, req }) => {
  if (operation !== 'create' && operation !== 'update') return args
  const file = req.file
  // Videoer og PDF'er hører til i Filer. Uden dette får redaktøren Payloads engelske "Invalid file type".
  if (file && !file.mimetype.startsWith('image/'))
    throw new APIError(
      `Medier er kun til billeder. Videoer (mp4, webm) og PDF'er uploades under Filer i venstremenuen (op til ${FIL_MAX_MB} MB).`,
      400,
      undefined,
      true,
    )
  if (!file || !TJEKKES.has(file.mimetype)) return args
  const data = file.data?.length ? file.data : file.tempFilePath ? await fs.readFile(file.tempFilePath) : undefined
  if (!data?.length) return args

  let meta: Metadata
  try {
    meta = await sharp(data).metadata()
  } catch {
    throw new APIError('Billedet kan ikke læses. Gem det som JPG, PNG eller WebP, og prøv igen.', 400, undefined, true)
  }
  const drejet = (meta.orientation ?? 1) >= 5
  const bredde = (drejet ? meta.height : meta.width) ?? 0
  const hoejde = (drejet ? meta.width : meta.height) ?? 0
  if (bredde && bredde < MIN_BREDDE) {
    throw new APIError(
      `Billedet er kun ${bredde} px bredt. Brug et billede, der er mindst ${MIN_BREDDE} px bredt, så det står skarpt på websitet.`,
      400,
      undefined,
      true,
    )
  }

  const animeret = (meta.pages ?? 1) > 1
  if (!SKALERES.has(file.mimetype) || animeret || Math.max(bredde, hoejde) <= MAX_SIDE) return args

  let s = sharp(data).rotate().resize({ width: MAX_SIDE, height: MAX_SIDE, fit: 'inside', withoutEnlargement: true })
  if (file.mimetype === 'image/jpeg') s = s.jpeg({ quality: 82, mozjpeg: true })
  else if (file.mimetype === 'image/png') s = s.png({ compressionLevel: 9, effort: 8 })
  else if (file.mimetype === 'image/webp') s = s.webp({ quality: 82 })
  else s = s.avif({ quality: 60 })
  const ny = await s.toBuffer()
  req.payload.logger.info(`Medier: ${file.name} skaleret ned fra ${bredde} × ${hoejde} px (${data.length} -> ${ny.length} bytes)`)
  if (file.tempFilePath) await fs.writeFile(file.tempFilePath, ny)
  req.file = { ...file, data: ny, size: ny.length }
  return args
}
