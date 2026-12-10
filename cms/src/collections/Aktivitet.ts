import type { CollectionConfig } from 'payload'
import { isAdmin } from '../access'

/*
 * Aktivitetslog: hvem gjorde hvad, hvornår. Skrives af hooks på alle samlinger og globaler (src/lib/aktivitet.ts)
 * og ved login. Kan kun læses af admin og ikke rettes. Poster ældre end 12 måneder slettes i den natlige kørsel.
 */
const laest = { readOnly: true } as const

export const Aktivitet: CollectionConfig = {
  slug: 'aktivitet',
  labels: { singular: 'Aktivitet', plural: 'Aktivitet' },
  admin: {
    useAsTitle: 'beskrivelse',
    defaultColumns: ['beskrivelse', 'hvem', 'handling', 'samling', 'createdAt'],
    group: 'Indstillinger',
    description: 'Hvem har oprettet, ændret, udgivet, flyttet eller slettet hvad, og hvornår. Gemmes i 12 måneder.',
    disableCopyToLocale: true,
  },
  defaultSort: '-createdAt',
  access: { read: isAdmin, create: () => false, update: () => false, delete: () => false },
  disableDuplicate: true,
  fields: [
    { name: 'beskrivelse', label: 'Hvad', type: 'text', admin: laest },
    {
      type: 'row',
      fields: [
        { name: 'hvem', label: 'Hvem', type: 'text', admin: laest },
        { name: 'bruger', label: 'Bruger', type: 'relationship', relationTo: 'users', admin: laest },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'handling',
          label: 'Handling',
          type: 'select',
          index: true,
          admin: laest,
          options: [
            { label: 'Oprettet', value: 'oprettet' },
            { label: 'Ændret', value: 'aendret' },
            { label: 'Kladde gemt', value: 'kladde' },
            { label: 'Udgivet', value: 'udgivet' },
            { label: 'Udgivelse fjernet', value: 'afpubliceret' },
            { label: 'Flyttet', value: 'flyttet' },
            { label: 'Links rettet', value: 'links' },
            { label: 'Slettet', value: 'slettet' },
            { label: 'Login', value: 'login' },
          ],
        },
        { name: 'samling', label: 'Samling', type: 'text', index: true, admin: laest },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'dokument', label: 'Dokument', type: 'text', admin: laest },
        { name: 'dokumentId', label: 'Id', type: 'text', admin: laest },
      ],
    },
    { name: 'link', label: 'Link i admin', type: 'text', admin: { ...laest, components: { Field: '/components/AktivitetLink#AktivitetLink' } } },
    { name: 'felter', label: 'Ændrede felter', type: 'text', admin: laest },
  ],
  timestamps: true,
}
