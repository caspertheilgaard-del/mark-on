import type { CollectionConfig, Validate } from 'payload'
import { blocks as blocksValidator } from 'payload/shared'
import { blockNames, pageBlocks } from '../blocks'
import { h1Problem, type BlockLike } from '../fields/overskrifter'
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

/** Kun én H1 pr. side. Tjekkes kun ved udgivelse (Payload validerer ikke kladder). */
const oneH1: Validate = (value, options) => {
  const problem = h1Problem((value ?? []) as BlockLike[], blockNames)
  if (problem) return problem
  return blocksValidator(value as never, options as never)
}

/** Canonical: en sti på websitet (/side/) eller en fuld adresse (https://…). */
const canonicalValid = (value: unknown) =>
  !value || (typeof value === 'string' && /^(\/|https?:\/\/)\S*$/.test(value.trim())) ||
  'Skriv en sti, fx /firmagaver/, eller en fuld adresse, der starter med https://.'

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
      admin: { description: 'Sådan vises siden i Google, når den deles, og i AI-søgning.' },
      fields: [
        // Forhåndsvisning af Google-resultatet og SEO-tjek (advarsler, ikke fejl).
        { name: 'googlePreview', type: 'ui', admin: { components: { Field: '/components/SeoPreview#SeoPreview' } } },
        {
          name: 'title',
          label: 'Titel (title-tag)',
          type: 'text',
          validate: requiredText('SEO-titlen'),
          admin: { description: 'Overskriften i Googles resultat. Højst ca. 60 tegn, fx "Firmagaver med logo | MarkOn".' },
        },
        {
          name: 'description',
          label: 'Beskrivelse (meta description)',
          type: 'textarea',
          validate: requiredText('SEO-beskrivelsen'),
          admin: { description: 'Teksten under titlen i Google. 70-160 tegn.' },
        },
        {
          name: 'summary',
          label: 'Kort fortalt',
          type: 'textarea',
          admin: {
            description:
              'Valgfrit. 2-3 sætninger om, hvad siden handler om, som AI-søgning (fx ChatGPT og Google AI) kan citere. Vises ikke på siden, men i llms.txt og sidens strukturerede data.',
          },
        },
        {
          type: 'collapsible',
          label: 'Deling på LinkedIn og Facebook',
          admin: { initCollapsed: true },
          fields: [
            {
              name: 'ogImage',
              label: 'Delingsbillede',
              type: 'upload',
              relationTo: 'medier',
              admin: {
                description:
                  'Vises, når siden deles på LinkedIn og Facebook. 1200 × 630 px. Tom = toppens billede, ellers standardbilledet under Site → SEO.',
              },
            },
            { name: 'ogTitle', label: 'Titel ved deling', type: 'text', admin: { description: 'Tom = SEO-titlen.' } },
            { name: 'ogDescription', label: 'Tekst ved deling', type: 'textarea', admin: { description: 'Tom = SEO-beskrivelsen.' } },
          ],
        },
        {
          type: 'collapsible',
          label: 'Avanceret',
          admin: { initCollapsed: true },
          fields: [
            {
              name: 'canonical',
              label: 'Canonical-adresse',
              type: 'text',
              validate: canonicalValid,
              admin: { description: 'Kun hvis siden er en kopi af en anden side, og Google skal bruge den anden, fx /firmagaver/. Tom = sidens egen adresse.' },
            },
            {
              name: 'noindex',
              label: 'Skjul for søgemaskiner (noindex)',
              type: 'checkbox',
              defaultValue: false,
              admin: { description: 'Siden kommer ikke i Google, sitemap og llms.txt. Den kan stadig åbnes med et link.' },
            },
          ],
        },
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
    {
      name: 'blocks',
      label: 'Sektioner',
      type: 'blocks',
      labels: { singular: 'Sektion', plural: 'Sektioner' },
      blocks: pageBlocks,
      validate: oneH1,
    },
    {
      name: 'kampagne',
      label: 'Kampagneside: vises ikke i sitemap, llms.txt og søgemaskiner',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Til landingssider for annoncer og mails. Siden får noindex. Læg den ikke i menuen, hvis den kun skal nås via kampagnen.',
      },
    },
  ],
}

// Samme påkrævede felter som websitet (src/content.config.ts), så en udgivet side altid kan bygges.
export const siderMangler = applyRequired(Sider.fields, paakraevet.sider as never)
