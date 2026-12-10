import type { CollectionConfig } from 'payload'
import { isAdmin, isLoggedIn, publishedOrLoggedIn } from '../access'
import { pageBlocks } from '../blocks'
import { offentligLaesning } from '../lib/toFaktor'

/*
 * Skabeloner til nye sider: en opbygning af sektioner med tydelige pladsholdere ([OVERSKRIFT]).
 * På en ny side vælges skabelonen i "Start fra skabelon"; siden får en kopi af sektionerne (ikke en
 * forbindelse), så ændringer i skabelonen bagefter ikke ændrer siden. Påvirker ikke websitet.
 */
export const Sideskabeloner: CollectionConfig = {
  slug: 'sideskabeloner',
  dbName: 'skabeloner', // kort tabelnavn: Postgres tillader højst 63 tegn
  labels: { singular: 'Sideskabelon', plural: 'Sideskabeloner' },
  admin: {
    group: 'Indhold',
    useAsTitle: 'navn',
    defaultColumns: ['navn', 'beskrivelse', 'updatedAt'],
    description: 'Opbygninger, en ny side kan starte fra. Brug pladsholdere som [OVERSKRIFT], så det er tydeligt, hvad der skal skrives.',
  },
  // Kladder, så en skabelon gerne må have tomme felter.
  versions: { drafts: { schedulePublish: false }, maxPerDoc: 20 },
  // Websitet læser uden login: to-trins-login må ikke kræves for at læse (src/lib/toFaktor.ts).
  custom: offentligLaesning,
  access: { read: publishedOrLoggedIn, create: isLoggedIn, update: isLoggedIn, delete: isAdmin, readVersions: isLoggedIn },
  fields: [
    { name: 'navn', label: 'Navn', type: 'text', required: true },
    { name: 'beskrivelse', label: 'Beskrivelse', type: 'textarea', admin: { description: 'Hvornår bruges skabelonen? Vises, når man vælger den.' } },
    {
      name: 'blocks',
      label: 'Sektioner',
      type: 'blocks',
      labels: { singular: 'Sektion', plural: 'Sektioner' },
      blocks: pageBlocks,
    },
  ],
}
