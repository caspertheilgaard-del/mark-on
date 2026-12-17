import type { CollectionConfig, PayloadRequest, Validate } from 'payload'
import { blocks as blocksValidator } from 'payload/shared'
import { blockNames, pageBlocks } from '../blocks'
import { h1Problem, type BlockLike } from '../fields/overskrifter'
import { isAdmin, isLoggedIn, publishedOrLoggedIn } from '../access'
import { buildOnDelete, buildOnPublish } from '../hooks/netlifyBuild'
import { applyRequired } from '../fields/paakraevet'
import { tjekFasteTekster } from '../fields/fasteTekster'
import paakraevet from '../blocks/paakraevet.json'
import { hrefField } from '../fields/links'
import { kvalitetstjek } from '../lib/kvalitetstjek'
import { beregnUrlOgBroedkrummer, koeFlytning, kopiSlug, kopiTitel, kopiUrl, planlaegFlytning, sidetraeFields } from '../fields/sidetrae'
import { offentligLaesning } from '../lib/toFaktor'
import { previewSiteUrl } from '../lib/preview'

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

type Row = BlockLike & { sektion?: unknown }

/**
 * "Genbrugelig sektion" -> den udgivne sektion, den peger på (som websitet viser den).
 * Returnerer en fejltekst, hvis sektionen ikke findes eller ikke er udgivet.
 */
async function expandReusable(blocks: Row[], req: PayloadRequest): Promise<Row[] | string> {
  const out: Row[] = []
  for (const [i, b] of blocks.entries()) {
    if (b?.blockType !== 'genbrugelig') {
      out.push(b)
      continue
    }
    const ref = b.sektion as { id?: number | string } | number | string | null | undefined
    const id = ref && typeof ref === 'object' ? ref.id : ref
    if (id == null || id === '') return `Sektion ${i + 1} (Genbrugelig sektion): vælg en sektion.`
    const doc = (await req.payload
      .findByID({ collection: 'genbrugelige-sektioner' as never, id, depth: 0, req, overrideAccess: true, disableErrors: true })
      .catch(() => null)) as { navn?: string; _status?: string; sektion?: Row[] } | null
    if (!doc) return `Sektion ${i + 1} (Genbrugelig sektion): sektionen findes ikke længere. Vælg en anden.`
    if (doc._status !== 'published')
      return `Sektion ${i + 1} (Genbrugelig sektion): "${doc.navn}" er ikke offentliggjort endnu. Offentliggør den under Indhold → Genbrugelige sektioner først.`
    out.push(...(doc.sektion ?? []))
  }
  return out
}

/** Kun én H1 pr. side, også når en genbrugelig sektion har den. Tjekkes kun ved udgivelse (Payload validerer ikke kladder). */
const oneH1: Validate = async (value, options) => {
  const blocks = (value ?? []) as Row[]
  const expanded = blocks.some((b) => b?.blockType === 'genbrugelig') ? await expandReusable(blocks, options.req) : blocks
  if (typeof expanded === 'string') return expanded
  const problem = h1Problem(expanded, blockNames)
  if (problem) return problem
  return blocksValidator(value as never, options as never)
}

/** Fjerner id'er (Payload laver nye), så en kopi af skabelonens sektioner ikke deler rækker med skabelonen. */
const withoutIds = (v: unknown): unknown =>
  Array.isArray(v)
    ? v.map(withoutIds)
    : v && typeof v === 'object'
      ? Object.fromEntries(Object.entries(v).filter(([k]) => k !== 'id').map(([k, x]) => [k, withoutIds(x)]))
      : v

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
    // Knappen "Forhåndsvisning" øverst: siden på preview-sitet med kladder (PREVIEW_SITE_URL, src/lib/preview.ts).
    ...(previewSiteUrl() ? { preview: (doc: Record<string, unknown>) => (typeof doc?.url === 'string' ? `${previewSiteUrl()}${doc.url}` : null) } : {}),
  },
  versions: { drafts: { schedulePublish: true }, maxPerDoc: 50 },
  // Websitet læser uden login: to-trins-login må ikke kræves for at læse (src/lib/toFaktor.ts).
  custom: offentligLaesning,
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
        return data
      },
      // Overside: URL = oversidens URL + sidste led. Brødkrummer ud fra kæden, når de laves automatisk.
      beregnUrlOgBroedkrummer,
      ({ data }) => {
        if (data && typeof data.url === 'string' && !data.slug) data.slug = slugFromUrl(data.url)
        return data
      },
      // "Start fra skabelon": en side uden sektioner får en kopi af skabelonens sektioner.
      async ({ data, originalDoc, req }) => {
        if (!data?.skabelon) return data
        const ref = data.skabelon as { id?: number | string } | number | string
        const id = typeof ref === 'object' ? ref.id : ref
        const blocks = (data.blocks ?? originalDoc?.blocks ?? []) as unknown[]
        if (id != null && !blocks.length) {
          const tpl = (await req.payload
            .findByID({ collection: 'sideskabeloner' as never, id, depth: 0, draft: true, req, overrideAccess: true, disableErrors: true })
            .catch(() => null)) as { blocks?: unknown[] } | null
          if (tpl?.blocks?.length) data.blocks = withoutIds(tpl.blocks)
        }
        data.skabelon = null
        return data
      },
    ],
    // Kvalitetstjekket efter flytteplanen, så undersider, der flytter med, tæller som udgivne.
    beforeChange: [tjekFasteTekster as never, planlaegFlytning, kvalitetstjek],
    // En flytning lægges i køen (jobbet "flytning" retter links, viderestillinger og undersider og bygger bagefter).
    afterChange: [koeFlytning, buildOnPublish],
    afterDelete: [buildOnDelete],
  },
  fields: [
    {
      name: 'titel',
      label: 'Titel i admin',
      type: 'text',
      required: true,
      hooks: { beforeDuplicate: [kopiTitel] },
      admin: { description: 'Bruges også i automatiske brødkrummer og i listen, når man vælger en side til et link.' },
    },
    // To faner: Indhold (sektionerne) og Teknisk (URL, SEO, deling, brødkrummer). Fanerne har intet navn,
    // så felterne ligger stadig øverst i dokumentet (samme data, ingen migration).
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Indhold',
          fields: [
            {
              name: 'skabelon',
              label: 'Start fra skabelon',
              type: 'relationship',
              relationTo: 'sideskabeloner',
              admin: {
                condition: (data) => !(data?.blocks as unknown[] | undefined)?.length,
                description:
                  'Valgfrit, kun på en side uden sektioner. Vælg en skabelon og tryk "Gem kladde": siden får en kopi af skabelonens sektioner med pladsholdere, som du retter. Skabeloner: Indhold → Sideskabeloner.',
              },
            },
            {
              name: 'blocks',
              label: 'Sektioner',
              type: 'blocks',
              labels: { singular: 'Sektion', plural: 'Sektioner' },
              blocks: pageBlocks,
              validate: oneH1,
            },
          ],
        },
        {
          label: 'Teknisk',
          description: 'URL, SEO, deling på LinkedIn og Facebook, menupunkt og brødkrummer.',
          fields: [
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
                  hooks: { beforeDuplicate: [kopiUrl] },
                  admin: {
                    description:
                      'Fx /firmajulegaver/. Rettes selv til små bogstaver og "/" før og efter, når du gemmer. Med en overside skriver du kun det sidste led (fx kundegaver). Ændrer du URL\'en på en udgivet side, laves en viderestilling, og links rettes, når du offentliggør.',
                  },
                },
                {
                  name: 'slug',
                  label: 'Id',
                  type: 'text',
                  unique: true,
                  hooks: { beforeDuplicate: [kopiSlug] },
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
              admin: {
                description: 'Laves automatisk, når "Lav brødkrummer automatisk" er slået til i højre side (så overskrives det, der står her). Den sidste (siden selv) har intet link.',
              },
              fields: [
                { name: 'label', label: 'Tekst', type: 'text' },
                hrefField(),
              ],
            },
          ],
        },
      ],
    },
    // Link til preview-sitet, "Kopiér link" og om preview er bygget efter sidens seneste ændring.
    { name: 'forhaandsvisning', type: 'ui', admin: { position: 'sidebar', components: { Field: '/components/Forhaandsvisning#Forhaandsvisning' } } },
    ...sidetraeFields,
    { name: 'fasteTekster', type: 'ui', admin: { position: 'sidebar', components: { Field: '/components/FasteTeksterHjaelp#FasteTeksterHjaelp' } } },
    {
      name: 'tags',
      label: 'Tags',
      type: 'relationship',
      relationTo: 'tags',
      hasMany: true,
      admin: {
        position: 'sidebar',
        description: 'Fx på produktsider. En produktliste (Karrusel eller Produkter), der viser et tag, viser siden, når den er udgivet. Tags: Indhold → Tags.',
      },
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
