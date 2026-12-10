import type { CollectionConfig, Field } from 'payload'
import { isAdmin, isLoggedIn } from '../access'
import { mediaFields } from '../fields/helpers'
import { hrefField } from '../fields/links'
import { buildOnChange, buildOnDeleteAlways } from '../hooks/netlifyBuild'
import { offentligLaesning } from '../lib/toFaktor'

/*
 * Cases ét sted. Sektionerne Case-mosaik, Case-bånd og Case-gitter kan vælge dem i stedet for at
 * have dem skrevet. Astro-loaderen (src/lib/payload-loader.ts) folder dem ud til sektionens felter:
 *   Case-mosaik: titel (eller kunde), kort tekst, link, billede
 *   Case-bånd:   titel (eller kunde), link, linktekst, billede
 *   Case-gitter: kunde, resultat, tekst ved mouse-over (= kort tekst), link, linktekst, billede
 * Opfind ingen cases: skriv kun det, MarkOn har leveret, og brug pladsholdere som [KORT OM CASEN].
 */
export const Cases: CollectionConfig = {
  slug: 'cases',
  labels: { singular: 'Case', plural: 'Cases' },
  admin: {
    group: 'Indhold',
    useAsTitle: 'customer',
    defaultColumns: ['customer', 'title', 'href', 'updatedAt'],
    description: 'Skriv en case én gang, og vælg den i sektionerne Case-mosaik, Case-bånd og Case-gitter. Ændringer bygger websitet igen.',
  },
  // Websitet læser uden login: to-trins-login må ikke kræves for at læse (src/lib/toFaktor.ts).
  custom: offentligLaesning,
  access: { read: () => true, create: isLoggedIn, update: isLoggedIn, delete: isAdmin },
  hooks: { afterChange: [buildOnChange], afterDelete: [buildOnDeleteAlways] },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'customer', label: 'Kunde', type: 'text', required: true, admin: { width: '50%' } },
        { name: 'title', label: 'Titel', type: 'text', admin: { width: '50%', description: 'Fx "Keepit · Julegave". Tom = kundens navn.' } },
      ],
    },
    { name: 'result', label: 'Resultat', type: 'text', admin: { description: 'Én linje, fx "Merchandise-sæt til rebranding". Vises i Case-gitteret.' } },
    {
      name: 'text',
      label: 'Kort tekst',
      type: 'textarea',
      admin: { description: '1-2 sætninger. Vises ved mouse-over i Case-mosaikken og Case-gitteret.' },
    },
    {
      type: 'row',
      fields: [
        hrefField('href', 'Link til casen', { admin: { width: '50%', description: 'Vælg casens side, fx /inspiration/bech-bruun/. Tom = intet link (# i mosaikken).' } }),
        { name: 'linkLabel', label: 'Linktekst', type: 'text', defaultValue: 'Se casen', admin: { width: '50%' } },
      ],
    },
    {
      name: 'image',
      label: 'Billede',
      type: 'group',
      admin: { description: 'Uden billede: skriv en pladsholder, fx [BILLEDE: CASE]. Alt-tekst skal udfyldes.' },
      fields: mediaFields().map((f) => ('name' in f && f.name === 'alt' ? ({ ...f, required: true } as Field) : f)),
    },
  ],
}
