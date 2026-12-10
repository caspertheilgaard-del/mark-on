import type { CollectionConfig } from 'payload'
import { isAdmin, isLoggedIn } from '../access'
import { buildOnChange, buildOnDeleteAlways } from '../hooks/netlifyBuild'
import { offentligLaesning } from '../lib/toFaktor'

/** "Messer og events" -> "messer-og-events" (æøå -> ae/oe/aa). */
export const slugify = (s: string) =>
  s
    .trim()
    .toLowerCase()
    .replace(/æ/g, 'ae')
    .replace(/ø/g, 'oe')
    .replace(/å/g, 'aa')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/*
 * Tags på sider, fx på produktsider. En produktliste (Karrusel eller Produkter) kan vise de udgivne
 * sider med et bestemt tag, fx kun produkterne til messer på Messer og events.
 */
export const Tags: CollectionConfig = {
  slug: 'tags',
  labels: { singular: 'Tag', plural: 'Tags' },
  admin: {
    group: 'Indhold',
    useAsTitle: 'navn',
    defaultColumns: ['navn', 'slug', 'updatedAt'],
    description: 'Sæt tags på sider (i højre side af siden). Produktlister kan vise de sider, der har et bestemt tag.',
  },
  // Websitet læser uden login: to-trins-login må ikke kræves for at læse (src/lib/toFaktor.ts).
  custom: offentligLaesning,
  access: { read: () => true, create: isLoggedIn, update: isLoggedIn, delete: isAdmin },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (data && typeof data.navn === 'string' && !data.slug) data.slug = slugify(data.navn)
        if (data && typeof data.slug === 'string') data.slug = slugify(data.slug)
        return data
      },
    ],
    afterChange: [buildOnChange],
    afterDelete: [buildOnDeleteAlways],
  },
  fields: [
    { name: 'navn', label: 'Navn', type: 'text', required: true, unique: true },
    { name: 'slug', label: 'Id', type: 'text', unique: true, index: true, admin: { description: 'Teknisk navn. Tom = laves ud fra navnet.' } },
  ],
}
