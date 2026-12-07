import type { CollectionConfig } from 'payload'
import { isAdmin, isLoggedIn } from '../access'

export const Medier: CollectionConfig = {
  slug: 'medier',
  labels: { singular: 'Medie', plural: 'Medier' },
  admin: { useAsTitle: 'filename', defaultColumns: ['filename', 'alt', 'updatedAt'] },
  access: {
    read: () => true,
    create: isLoggedIn,
    update: isLoggedIn,
    delete: isAdmin,
  },
  upload: {
    // Uden S3 (Supabase) gemmes filerne lokalt her. Astro laver selv de optimerede størrelser.
    staticDir: 'media',
    mimeTypes: ['image/*'],
  },
  fields: [
    {
      name: 'alt',
      label: 'Alt-tekst',
      type: 'text',
      required: true,
      admin: { description: 'Beskriv billedet for dem, der ikke kan se det. Kan tilpasses, hvor billedet bruges.' },
    },
  ],
}
