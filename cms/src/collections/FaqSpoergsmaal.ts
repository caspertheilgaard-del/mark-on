import type { CollectionConfig } from 'payload'
import { isAdmin, isLoggedIn } from '../access'
import { richLines } from '../fields/helpers'
import { buildOnChange, buildOnDeleteAlways } from '../hooks/netlifyBuild'
import { offentligLaesning } from '../lib/toFaktor'

/*
 * FAQ-bibliotek: spørgsmål, der bruges på flere sider, skrives én gang her. FAQ-sektionen vælger
 * dem under "Spørgsmål fra biblioteket"; de vises efter sektionens egne spørgsmål.
 * Felterne svarer til et spørgsmål i FAQ-sektionen (question, answer), så loaderen kan lægge dem sammen.
 */
export const FaqSpoergsmaal: CollectionConfig = {
  slug: 'faq-spoergsmaal',
  labels: { singular: 'FAQ-spørgsmål', plural: 'FAQ' },
  admin: {
    group: 'Indhold',
    useAsTitle: 'question',
    defaultColumns: ['question', 'emne', 'updatedAt'],
    description: 'Spørgsmål og svar, der kan vælges i FAQ-sektionerne. Ret et spørgsmål her, så følger alle sider med. Ændringer bygger websitet igen.',
  },
  // Websitet læser uden login: to-trins-login må ikke kræves for at læse (src/lib/toFaktor.ts).
  custom: offentligLaesning,
  access: { read: () => true, create: isLoggedIn, update: isLoggedIn, delete: isAdmin },
  hooks: { afterChange: [buildOnChange], afterDelete: [buildOnDeleteAlways] },
  fields: [
    { name: 'question', label: 'Spørgsmål', type: 'text', required: true },
    { ...richLines('answer', 'Svar', 'Ét eller flere korte afsnit.'), minRows: 1, required: true },
    {
      name: 'emne',
      label: 'Emne',
      type: 'text',
      index: true,
      admin: { position: 'sidebar', description: 'Fx "Levering", "Logo" eller "Julegaver". Kun til at finde spørgsmålene i listen.' },
    },
  ],
}
