import type { CollectionConfig } from 'payload'
import { pageBlocks } from '../blocks'
import { isAdmin, isLoggedIn, publishedOrLoggedIn } from '../access'
import { buildOnDelete, buildOnPublish } from '../hooks/netlifyBuild'
import { applyRequired } from '../fields/paakraevet'
import paakraevet from '../blocks/paakraevet.json'

/* Websitet bygges kun, hvis alle udgivne sider er gyldige. Derfor tjekkes det her, før en side kan udgives. */
const URL_RE = /^\/(?:[a-z0-9]+(?:-[a-z0-9]+)*\/)*$/

/** "Test/ew" -> "/test/ew/". Små bogstaver, æøå -> ae/oe/aa, mellemrum -> bindestreg, "/" før og efter. */
export const normalizeUrl = (value: unknown): unknown => {
  if (typeof value !== 'string' || !value.trim()) return value
  const parts = value
    .trim()
    .toLowerCase()
    .replace(/æ/g, 'ae')
    .replace(/ø/g, 'oe')
    .replace(/å/g, 'aa')
    .split('/')
    .map((p) => p.trim().replace(/\s+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, ''))
    .filter(Boolean)
  return parts.length ? `/${parts.join('/')}/` : '/'
}

/** Id ud fra URL'en, hvis det er tomt: "/firmagaver/kundegaver/" -> "firmagaver-kundegaver", "/" -> "forside". */
const slugFromUrl = (url: string) => url.replace(/^\/|\/$/g, '').replace(/\//g, '-') || 'forside'

const requiredText = (label: string) => (value: unknown) =>
  (typeof value === 'string' && value.trim() !== '') || `${label} skal udfyldes, før siden kan offentliggøres.`

/* Felterne svarer til siderne i src/content.config.ts (Astro). */
export const Sider: CollectionConfig = {
  slug: 'sider',
  labels: { singular: 'Side', plural: 'Sider' },
  admin: {
    useAsTitle: 'titel',
    defaultColumns: ['titel', 'url', '_status', 'updatedAt'],
    description: 'Hver side består af sektioner (blokke). "Gem kladde" ændrer ikke websitet; "Offentliggør ændringer" bygger det igen.',
  },
  versions: { drafts: { schedulePublish: false }, maxPerDoc: 50 },
  access: {
    read: publishedOrLoggedIn,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isAdmin,
    readVersions: isLoggedIn,
  },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (!data) return data
        data.url = normalizeUrl(data.url)
        if (typeof data.url === 'string' && !data.slug) data.slug = slugFromUrl(data.url)
        return data
      },
    ],
    afterChange: [buildOnPublish],
    afterDelete: [buildOnDelete],
  },
  fields: [
    { name: 'titel', label: 'Titel i admin', type: 'text', required: true },
    {
      type: 'row',
      fields: [
        {
          name: 'url',
          label: 'URL',
          type: 'text',
          required: true,
          unique: true,
          index: true,
          validate: (value: unknown) =>
            (typeof value === 'string' && URL_RE.test(value)) ||
            'URL skal se sådan ud: /firmagaver/kundegaver/ (små bogstaver, tal og bindestreger, "/" før og efter).',
          admin: { description: 'Fx /firmajulegaver/. Rettes selv til små bogstaver og "/" før og efter, når du gemmer.' },
        },
        {
          name: 'slug',
          label: 'Id',
          type: 'text',
          unique: true,
          admin: { description: 'Teknisk navn. Lad det stå tomt, så laves det ud fra URL\'en.' },
        },
      ],
    },
    {
      name: 'seo',
      label: 'SEO',
      type: 'group',
      fields: [
        { name: 'title', label: 'Titel (title-tag)', type: 'text', validate: requiredText('SEO-titlen') },
        { name: 'description', label: 'Beskrivelse (meta description)', type: 'textarea', validate: requiredText('SEO-beskrivelsen') },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'menu', label: 'Aktivt menupunkt', type: 'text' },
        {
          name: 'scale',
          label: 'Typografi',
          type: 'select',
          defaultValue: 'standard',
          options: [
            { label: 'Standard (44 px h2)', value: 'standard' },
            { label: 'Stor (48 px h2)', value: 'large' },
          ],
        },
      ],
    },
    {
      name: 'breadcrumbs',
      label: 'Brødkrummer',
      type: 'array',
      labels: { singular: 'Brødkrumme', plural: 'Brødkrummer' },
      fields: [
        { name: 'label', label: 'Tekst', type: 'text' },
        { name: 'href', label: 'Link', type: 'text' },
      ],
    },
    { name: 'blocks', label: 'Sektioner', type: 'blocks', labels: { singular: 'Sektion', plural: 'Sektioner' }, blocks: pageBlocks },
  ],
}

// Samme påkrævede felter som websitet (src/content.config.ts), så en udgivet side altid kan bygges.
export const siderMangler = applyRequired(Sider.fields, paakraevet.sider as never)
