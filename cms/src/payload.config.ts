import { postgresAdapter } from '@payloadcms/db-postgres'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { s3Storage } from '@payloadcms/storage-s3'
import { da } from '@payloadcms/translations/languages/da'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Filer } from './collections/Filer'
import { Medier } from './collections/Medier'
import { tilfoejBilledformater } from './fields/billedformater'
import { Sider } from './collections/Sider'
import { Users } from './collections/Users'
import { Viderestillinger } from './collections/Viderestillinger'
import { Cases } from './collections/Cases'
import { FaqSpoergsmaal } from './collections/FaqSpoergsmaal'
import { GenbrugeligeSektioner } from './collections/GenbrugeligeSektioner'
import { Medarbejdere } from './collections/Medarbejdere'
import { Sideskabeloner } from './collections/Sideskabeloner'
import { Tags } from './collections/Tags'
import { FasteTekster } from './globals/FasteTekster'
import { Site } from './globals/Site'
import { Aktivitet } from './collections/Aktivitet'
import { Henvendelser } from './collections/Henvendelser'
import { driftEndpoints } from './endpoints/drift'
import { PreviewStatus, previewStatusEndpoint } from './lib/preview'
import { jobs } from './jobs'
import { aktivitetPaaGlobal, aktivitetPaaSamling } from './lib/aktivitet'
import { kanRedigere, planlagtUdgivelseUdenKode, toFaktorPlugins } from './lib/toFaktor'

const dirname = path.dirname(fileURLToPath(import.meta.url))

// Supabase Storage via S3-adapteren, når S3_BUCKET er sat. Ellers gemmes billeder lokalt (cms/media).
const useS3 = Boolean(process.env.S3_BUCKET)

// CMS'ets egen adresse. Login virker kun, når browserens adresse står i csrf-listen præcis
// (uden "/" til sidst), så adressen renses, og Netlifys egen adresse (URL) kommer med.
const clean = (u?: string) => (u || '').trim().replace(/\/+$/, '')
const serverURL = clean(process.env.PAYLOAD_PUBLIC_SERVER_URL) || clean(process.env.URL)
const origins = [...new Set([serverURL, clean(process.env.URL), 'https://markon-cms.netlify.app'].filter(Boolean))]

// Mail (glemt adgangskode, invitationer) via SMTP, når SMTP_HOST er sat. Ellers skrives mails kun i loggen.
const smtpPort = Number(process.env.SMTP_PORT || 587)
const email = process.env.SMTP_HOST
  ? nodemailerAdapter({
      defaultFromAddress: process.env.EMAIL_FROM || process.env.SMTP_USER || '',
      defaultFromName: process.env.EMAIL_FROM_NAME || 'MarkOn CMS',
      transportOptions: {
        host: process.env.SMTP_HOST,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      },
    })
  : undefined

const alleSamlinger = [Sider, Medier, Filer, GenbrugeligeSektioner, Sideskabeloner, Cases, Medarbejdere, FaqSpoergsmaal, Tags, Henvendelser, Viderestillinger, Users, Aktivitet]
const alleGlobaler = [Site, FasteTekster]
// Advarsel ved billedfelter, når formatet ikke passer til stedet (src/fields/billedformater.ts).
tilfoejBilledformater(alleSamlinger, alleGlobaler)
// Aktivitetslog: hooks på alle samlinger og globaler (src/lib/aktivitet.ts).
const collections = alleSamlinger.map(aktivitetPaaSamling)
// Preview-status (skjult, tidspunkt for sidste preview-build) logges ikke i aktiviteten.
const globals = [...alleGlobaler.map(aktivitetPaaGlobal), PreviewStatus]

// Store uploads direkte fra browseren til Supabase (uden om Netlifys grænse på ca. 6 MB pr. kald), kun for Filer.
const klientUpload = useS3 && process.env.S3_KLIENT_UPLOAD === '1'
const s3Faelles = {
  enabled: useS3,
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
}

const config = buildConfig({
  serverURL,
  csrf: origins,
  cors: origins,
  email,
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: ' · MarkOn CMS' },
    // Bjælke, når admin er åbnet på en adresse, hvor gem og udgiv afvises (se components/ForkertAdresse.tsx).
    components: { providers: ['/components/ForkertAdresse#ForkertAdresse'] },
  },
  i18n: {
    supportedLanguages: { da },
    fallbackLanguage: 'da',
  },
  collections,
  // Mapper i Medier og Filer (folders: true på samlingerne). Kun Admin og Redaktør med fuld adgang (to-trins-login) kan se og ændre mapperne.
  folders: {
    collectionOverrides: [
      ({ collection }) => ({
        ...collection,
        labels: { singular: 'Mappe', plural: 'Mapper' },
        access: {
          read: ({ req }) => kanRedigere(req),
          create: ({ req }) => kanRedigere(req),
          update: ({ req }) => kanRedigere(req),
          delete: ({ req }) => kanRedigere(req),
          readVersions: ({ req }) => kanRedigere(req),
        },
      }),
    ],
  },
  globals,
  // Jobkøen: planlagte udgivelser og flytninger (src/jobs/), og drift (backup) til Netlifys planlagte funktioner.
  jobs,
  endpoints: [...driftEndpoints, previewStatusEndpoint],
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    /*
     * Supabase' pooler giver højst 15 forbindelser i session mode (port 5432). Hver kørende kopi af CMS'et på Netlify
     * holdt op til 10 (pg's standard), og en frosset serverfunktion slipper dem ikke. Så kunne buildet ikke komme til
     * (EMAXCONNSESSION), og admin ventede på en ledig forbindelse. Derfor få forbindelser pr. kopi, som lukkes hurtigt.
     * Brug transaction mode (port 6543) i DATABASE_URI, se cms/README.md. DB_POOL_MAX kan hæve tallet.
     */
    pool: {
      connectionString: process.env.DATABASE_URI || '',
      max: Number(process.env.DB_POOL_MAX) || 5,
      idleTimeoutMillis: 2_000,
      connectionTimeoutMillis: 20_000,
      allowExitOnIdle: true,
    },
    // Lokalt skubbes skemaet automatisk. I produktion køres migrationer (npm run migrate) i build.
    push: process.env.NODE_ENV !== 'production',
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  sharp,
  plugins: [
    // To lagre i samme bucket: clientUploads gælder for alle samlinger i ét lager, og Medier skal altid gennem
    // serveren (billedtjek og nedskalering, src/lib/billeder.ts). Med ét fælles lager blev alle billeder afvist.
    s3Storage({ ...s3Faelles, collections: { medier: true }, clientUploads: false }),
    s3Storage({
      ...s3Faelles,
      collections: { filer: true },
      clientUploads: klientUpload ? { access: ({ req }) => kanRedigere(req) } : false,
    }),
    // To-trins-login skal være sidst (det pakker alle samlingers adgang ind), src/lib/toFaktor.ts.
    ...toFaktorPlugins(),
  ],
})

// Planlagte udgivelser virker også for brugere med to-trins-login (se src/lib/toFaktor.ts).
export default config.then(planlagtUdgivelseUdenKode)
