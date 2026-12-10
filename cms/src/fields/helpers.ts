import type { ArrayField, Field, GroupField, UploadField } from 'payload'
import { altForslagAktiv } from '../lib/altForslagAktiv'
import { formateret, hrefField } from './links'

/*
 * Feltnavnene følger zod-skemaet i src/content.config.ts (Astro), så indholdet kan gå
 * direkte frem og tilbage. To konventioner:
 * - En liste af tekster (fx `body`) er et array med feltet `linje`.
 * - En liste af billeder (fx muleposerne) er et array med feltet `billede`.
 * Astro-loaderen (src/lib/payload-loader.ts) pakker begge dele ud igen.
 * Tekst kan markere nøgleord med **fed**.
 */

export const link = (name: string, label: string, extra: Partial<GroupField> = {}): GroupField => ({
  name,
  label,
  type: 'group',
  fields: [
    { name: 'label', label: 'Tekst', type: 'text' },
    hrefField(),
  ],
  ...extra,
})

export const links = (name: string, label: string): ArrayField => ({
  name,
  label,
  type: 'array',
  fields: [
    { name: 'label', label: 'Tekst', type: 'text' },
    hrefField(),
  ],
})

/** En liste af tekster. `rich`: websitet formaterer teksten (**fed**, *kursiv*, [links](/side/)), så feltet får knapperne. */
export const lines = (name: string, label: string, description?: string, opts: { rich?: boolean } = {}): ArrayField => {
  const linje: Field = { name: 'linje', label: 'Tekst', type: 'textarea' }
  return {
    name,
    label,
    type: 'array',
    labels: { singular: 'Afsnit', plural: 'Afsnit' },
    admin: description ? { description } : undefined,
    fields: [opts.rich ? formateret(linje) : linje],
  }
}

/** Brødtekst, som websitet formaterer (se lines). */
export const richLines = (name: string, label: string, description?: string): ArrayField => lines(name, label, description, { rich: true })

/** En overskrift, som websitet formaterer: **fed** bliver Bold 700. */
export const richHeading = (name: string, label: string, description?: string): Field =>
  formateret({ name, label, type: 'text', ...(description ? { admin: { description } } : {}) })

export const upload = (name: string, label = 'Billede', required = false): UploadField => ({
  name,
  label,
  type: 'upload',
  relationTo: 'medier',
  required,
})

export const imageList = (name: string, label: string): ArrayField => ({
  name,
  label,
  type: 'array',
  labels: { singular: 'Billede', plural: 'Billeder' },
  fields: [upload('billede', 'Billede', true)],
})

/** Et billede, eller en synlig pladsholder til MarkOn har leveret billedet (som `media` i zod). */
export const mediaFields = (extra: Field[] = []): Field[] => [
  upload('src'),
  {
    name: 'alt',
    label: 'Alt-tekst',
    type: 'text',
    admin: {
      description: 'Beskriv billedet her på siden',
      components: { afterInput: [{ path: '/components/AltForslag#AltForslag', clientProps: { aktiv: altForslagAktiv(), kilde: 'soeskende' } }] },
    },
  },
  { name: 'placeholder', label: 'Pladsholder', type: 'text', admin: { description: 'Vises, til billedet findes, fx [BILLEDE: GAVESHOP]' } },
  {
    name: 'background',
    label: 'Baggrund',
    type: 'select',
    defaultValue: 'sand',
    options: [
      { label: 'Sand', value: 'sand' },
      { label: 'Hvid', value: 'white' },
    ],
  },
  {
    name: 'position',
    label: 'Billedudsnit (object-position)',
    type: 'text',
    admin: { description: 'Fx "50% 20%" eller "top". Tom = billedets fokuspunkt fra Medier (midten, hvis der ikke er sat et).' },
  },
  ...extra,
]

export const media = (name: string, label = 'Billede', extra: Field[] = []): GroupField => ({
  name,
  label,
  type: 'group',
  fields: mediaFields(extra),
})

export const select = (name: string, label: string, values: string[], defaultValue?: string): Field => ({
  name,
  label,
  type: 'select',
  defaultValue,
  options: values.map((v) => ({ label: v, value: v })),
})

export const text = (name: string, label: string, required = false): Field => ({ name, label, type: 'text', required })
export const textarea = (name: string, label: string): Field => ({ name, label, type: 'textarea' })
export const number = (name: string, label: string, defaultValue?: number): Field => ({ name, label, type: 'number', defaultValue })
export const checkbox = (name: string, label: string): Field => ({ name, label, type: 'checkbox', defaultValue: false })
