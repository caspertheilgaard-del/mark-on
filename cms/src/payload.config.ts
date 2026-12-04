import { postgresAdapter } from '@payloadcms/db-postgres'
import { s3Storage } from '@payloadcms/storage-s3'
import { da } from '@payloadcms/translations/languages/da'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Medier } from './collections/Medier'
import { Sider } from './collections/Sider'
import { Users } from './collections/Users'
import { Site } from './globals/Site'

const dirname = path.dirname(fileURLToPath(import.meta.url))

// Supabase Storage via S3-adapteren, når S3_BUCKET er sat. Ellers gemmes billeder lokalt (cms/media).
const useS3 = Boolean(process.env.S3_BUCKET)

export default buildConfig({
  serverURL: process.env.PAYLOAD_PUBLIC_SERVER_URL || '',
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: ' · MarkOn CMS' },
  },
  i18n: {
    supportedLanguages: { da },
    fallbackLanguage: 'da',
  },
  collections: [Sider, Medier, Users],
  globals: [Site],
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URI || '' },
    // Lokalt skubbes skemaet automatisk. I produktion køres migrationer (npm run migrate) i build.
    push: process.env.NODE_ENV !== 'production',
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  sharp,
  plugins: [
    s3Storage({
      enabled: useS3,
      collections: { medier: true },
      bucket: process.env.S3_BUCKET || '',
      config: {
        endpoint: process.env.S3_ENDPOINT,
        region: process.env.S3_REGION,
        forcePathStyle: true,
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
          secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
        },
      },
    }),
  ],
})
