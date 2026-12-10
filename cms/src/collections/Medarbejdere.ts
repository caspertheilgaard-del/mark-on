import type { CollectionConfig } from 'payload'
import { isAdmin, isLoggedIn } from '../access'
import { upload } from '../fields/helpers'
import { buildOnChange, buildOnDeleteAlways } from '../hooks/netlifyBuild'
import { offentligLaesning } from '../lib/toFaktor'

/*
 * Medarbejderne ét sted. "Mød holdet" (Om os og Kontakt) viser grupperne fra Site → Medarbejdere;
 * hver gruppe får de personer, hvis "Gruppe" er det samme navn, sorteret efter "Rækkefølge".
 * Sektionen Team kan også vælge personer herfra. Astro-loaderen giver samme form som site.json.
 */
export const Medarbejdere: CollectionConfig = {
  slug: 'medarbejdere',
  labels: { singular: 'Medarbejder', plural: 'Medarbejdere' },
  admin: {
    group: 'Indhold',
    useAsTitle: 'name',
    defaultColumns: ['name', 'role', 'gruppe', 'raekkefoelge', 'updatedAt'],
    description: 'Ret en person her, så følger Om os, Kontakt og andre sider med. Ændringer bygger websitet igen.',
  },
  defaultSort: ['gruppe', 'raekkefoelge'],
  // Websitet læser uden login: to-trins-login må ikke kræves for at læse (src/lib/toFaktor.ts).
  custom: offentligLaesning,
  access: { read: () => true, create: isLoggedIn, update: isLoggedIn, delete: isAdmin },
  hooks: { afterChange: [buildOnChange], afterDelete: [buildOnDeleteAlways] },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', label: 'Navn', type: 'text', required: true, admin: { width: '50%' } },
        { name: 'role', label: 'Rolle', type: 'text', admin: { width: '50%' } },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'gruppe',
          label: 'Gruppe',
          type: 'text',
          required: true,
          index: true,
          admin: { width: '50%', description: 'Skal hedde det samme som gruppen i Site → Medarbejdere, fx "Ledelse og salg".' },
        },
        {
          name: 'raekkefoelge',
          label: 'Rækkefølge',
          type: 'number',
          defaultValue: 100,
          admin: { width: '50%', description: 'Lavest står først i gruppen. Samme tal: efter navn.' },
        },
      ],
    },
    {
      name: 'photo',
      label: 'Foto',
      type: 'group',
      fields: [
        upload('src'),
        { name: 'alt', label: 'Alt-tekst', type: 'text', admin: { description: 'Fx "Portræt af Lars Erdal". Skal udfyldes, når der er et foto.' } },
      ],
    },
    {
      name: 'phone',
      label: 'Telefon',
      type: 'group',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'label', label: 'Visning', type: 'text', admin: { width: '50%', description: 'Fx "Mobil".' } },
            { name: 'number', label: 'Nummer', type: 'text', admin: { width: '50%', description: 'Fx "5129 6647".' } },
          ],
        },
      ],
    },
    { name: 'email', label: 'Mail', type: 'text' },
  ],
}
