import type { CollectionConfig } from 'payload'
import { pageBlocks } from '../blocks'
import { isAdmin, isLoggedIn, publishedOrLoggedIn } from '../access'
import { buildOnDelete, buildOnPublish } from '../hooks/netlifyBuild'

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
  hooks: { afterChange: [buildOnPublish], afterDelete: [buildOnDelete] },
  fields: [
    { name: 'titel', label: 'Titel i admin', type: 'text', required: true },
    {
      type: 'row',
      fields: [
        { name: 'url', label: 'URL', type: 'text', required: true, unique: true, index: true, admin: { description: 'Fx /firmajulegaver/' } },
        { name: 'slug', label: 'Id', type: 'text', required: true, unique: true, admin: { description: 'Teknisk navn (filnavnet før CMS), fx firmajulegaver' } },
      ],
    },
    {
      name: 'seo',
      label: 'SEO',
      type: 'group',
      fields: [
        { name: 'title', label: 'Titel (title-tag)', type: 'text' },
        { name: 'description', label: 'Beskrivelse (meta description)', type: 'textarea' },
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
