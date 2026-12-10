import type { CollectionConfig } from 'payload'
import { isAdmin, isLoggedIn, publishedOrLoggedIn } from '../access'
import { sectionBlocks } from '../blocks'
import { tjekFasteTekster } from '../fields/fasteTekster'
import { buildOnDelete, buildOnPublish } from '../hooks/netlifyBuild'
import { offentligLaesning } from '../lib/toFaktor'

/*
 * En sektion, der bruges på flere sider (fx samme FAQ eller "Hvor vil du hen nu?"). På siderne vælges
 * den med sektionstypen "Genbrugelig sektion"; Astro-loaderen sætter indholdet ind ved build.
 * Som Sider: kladder og versioner, og "Offentliggør ændringer" bygger websitet igen.
 */
export const GenbrugeligeSektioner: CollectionConfig = {
  slug: 'genbrugelige-sektioner',
  dbName: 'gensek', // kort tabelnavn: Postgres tillader højst 63 tegn
  labels: { singular: 'Genbrugelig sektion', plural: 'Genbrugelige sektioner' },
  admin: {
    group: 'Indhold',
    useAsTitle: 'navn',
    defaultColumns: ['navn', '_status', 'updatedAt'],
    description:
      'Skriv en sektion én gang, og brug den på flere sider (sektionstypen "Genbrugelig sektion"). Når du offentliggør ændringer her, følger alle sider med.',
  },
  versions: { drafts: { schedulePublish: true }, maxPerDoc: 50 },
  // Websitet læser uden login: to-trins-login må ikke kræves for at læse (src/lib/toFaktor.ts).
  custom: offentligLaesning,
  access: { read: publishedOrLoggedIn, create: isLoggedIn, update: isLoggedIn, delete: isAdmin, readVersions: isLoggedIn },
  hooks: {
    beforeChange: [tjekFasteTekster as never],
    afterChange: [buildOnPublish],
    afterDelete: [buildOnDelete],
  },
  fields: [
    { name: 'navn', label: 'Navn i admin', type: 'text', required: true, admin: { description: 'Fx "FAQ om levering" eller "Hvor vil du hen nu? (gaver)".' } },
    {
      name: 'sektion',
      label: 'Sektion',
      type: 'blocks',
      minRows: 1,
      maxRows: 1,
      labels: { singular: 'Sektion', plural: 'Sektioner' },
      blocks: sectionBlocks,
      admin: { description: 'Én sektion af de almindelige typer. Overskriftsniveauet under "Visning" gælder på alle sider, der bruger den.' },
    },
  ],
}
