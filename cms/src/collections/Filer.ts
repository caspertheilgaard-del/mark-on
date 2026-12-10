import type { CollectionConfig } from 'payload'
import { isAdmin, isLoggedIn } from '../access'
import { buildOnChange, buildOnDeleteAlways } from '../hooks/netlifyBuild'
import { offentligLaesning } from '../lib/toFaktor'

/*
 * Filer, der ikke er billeder: kataloger (PDF) og videoer (mp4, webm). De ligger for sig selv, så de
 * aldrig dukker op, hvor man vælger et billede, og omvendt.
 *
 * På websitet: Astro kopierer alle filer herfra til /filer/<filnavn> ved build (src/pages/filer/[fil].ts),
 * så links peger på websitets egen adresse. Linkfelter har "Vælg fil", der indsætter den adresse.
 * Ændringer her bygger websitet igen.
 */
export const Filer: CollectionConfig = {
  slug: 'filer',
  labels: { singular: 'Fil', plural: 'Filer' },
  admin: {
    useAsTitle: 'titel',
    defaultColumns: ['titel', 'filename', 'mimeType', 'filesize', 'updatedAt'],
    description:
      'Kataloger (PDF) og videoer (mp4 eller webm). Link til en fil med "Vælg fil" under et linkfelt; på websitet hedder den /filer/<filnavn>. Filen kommer på websitet ved næste build.',
  },
  // Websitet læser uden login: to-trins-login må ikke kræves for at læse (src/lib/toFaktor.ts).
  custom: offentligLaesning,
  access: { read: () => true, create: isLoggedIn, update: isLoggedIn, delete: isAdmin },
  hooks: { afterChange: [buildOnChange], afterDelete: [buildOnDeleteAlways] },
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
