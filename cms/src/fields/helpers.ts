import type { ArrayField, Field, GroupField, UploadField } from 'payload'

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
    { name: 'href', label: 'Link', type: 'text', admin: { description: 'Fx /kontakt/, tel:+4586198686 eller #' } },
  ],
  ...extra,
})

export const links = (name: string, label: string): ArrayField => ({
  name,
  label,
  type: 'array',
  fields: [
    { name: 'label', label: 'Tekst', type: 'text' },
    { name: 'href', label: 'Link', type: 'text' },
  ],
})

export const lines = (name: string, label: string, description?: string): ArrayField => ({
  name,
  label,
  type: 'array',
  labels: { singular: 'Afsnit', plural: 'Afsnit' },
  admin: description ? { description } : undefined,
  fields: [{ name: 'linje', label: 'Tekst', type: 'textarea' }],
})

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
  { name: 'alt', label: 'Alt-tekst', type: 'text', admin: { description: 'Beskriv billedet her på siden' } },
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
  { name: 'position', label: 'Billedudsnit (object-position)', type: 'text' },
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
