import { APIError, type CollectionBeforeValidateHook, type CollectionConfig } from 'payload'
import { isAdmin, isLoggedIn } from '../access'
import { buildOnChange, buildOnDeleteAlways } from '../hooks/netlifyBuild'
import { FIL_MAX_MB } from '../lib/billeder'
import { offentligLaesning } from '../lib/toFaktor'

/*
 * Filer, der ikke er billeder: kataloger (PDF) og videoer (mp4, webm). De ligger for sig selv, så de
 * aldrig dukker op, hvor man vælger et billede, og omvendt.
 *
 * På websitet: Astro kopierer alle filer herfra til /filer/<filnavn> ved build (src/pages/filer/[fil].ts),
 * så links peger på websitets egen adresse. Linkfelter har "Vælg fil", der indsætter den adresse.
 * Ændringer her bygger websitet igen.
 */
/** Filtypen og endelsen skal passe sammen, så fx katalog.html med PDF-indhold aldrig ender på websitet som en webside. */
export const FIL_ENDELSER: Record<string, string> = { 'application/pdf': 'pdf', 'video/mp4': 'mp4', 'video/webm': 'webm' }

const tjekEndelse: CollectionBeforeValidateHook = ({ data, originalDoc }) => {
  const filename = (data?.filename ?? originalDoc?.filename) as string | undefined
  const mimeType = (data?.mimeType ?? originalDoc?.mimeType) as string | undefined
  if (!filename) return data
  const endelse = filename.split('.').pop()?.toLowerCase()
  const forventet = mimeType ? FIL_ENDELSER[mimeType] : undefined
  if (!forventet || endelse !== forventet || !filename.includes('.'))
    throw new APIError(
      `Filen skal være en PDF (.pdf) eller en video (.mp4 eller .webm), og endelsen skal passe til indholdet. "${filename}" er ${mimeType ?? 'en ukendt type'}${forventet ? `, så filnavnet skal ende på .${forventet}` : ''}.`,
      400,
      undefined,
      true,
    )
  const filesize = (data?.filesize ?? originalDoc?.filesize) as number | undefined
  if (filesize && filesize > FIL_MAX_MB * 1024 * 1024)
    throw new APIError(
      `Filen fylder ${Math.round(filesize / 1024 / 1024)} MB. Den må højst fylde ${FIL_MAX_MB} MB. Gør videoen kortere eller mindre (fx 1080p), og prøv igen.`,
      400,
      undefined,
      true,
    )
  return data
}

export const Filer: CollectionConfig = {
  slug: 'filer',
  labels: { singular: 'Fil', plural: 'Filer' },
  // Mapper: kun til overblik i CMS'et. Adressen /filer/<filnavn> ændres ikke, når en fil flyttes.
  folders: true,
  admin: {
    useAsTitle: 'titel',
    defaultColumns: ['titel', 'filename', 'mimeType', 'filesize', 'updatedAt'],
    description:
      `Kataloger (PDF) og videoer (mp4 eller webm), op til ${FIL_MAX_MB} MB. Link til en fil med "Vælg fil" under et linkfelt; på websitet hedder den /filer/<filnavn>. Filen kommer på websitet ved næste build.`,
  },
  // Websitet læser uden login: to-trins-login må ikke kræves for at læse (src/lib/toFaktor.ts).
  custom: offentligLaesning,
  access: { read: () => true, create: isLoggedIn, update: isLoggedIn, delete: isAdmin },
  hooks: { beforeValidate: [tjekEndelse], afterChange: [buildOnChange], afterDelete: [buildOnDeleteAlways] },
  upload: {
    staticDir: 'filer',
    mimeTypes: ['application/pdf', 'video/mp4', 'video/webm'],
    focalPoint: false,
    crop: false,
  },
  fields: [
    {
      name: 'titel',
      label: 'Titel',
      type: 'text',
      required: true,
      admin: { description: 'Fx "Katalog firmatøj 2027". Vises kun i CMS\'et (og i listen under "Vælg fil").' },
    },
  ],
}
