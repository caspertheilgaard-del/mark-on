import type { GlobalConfig } from 'payload'
import { isLoggedIn, publishedOrLoggedIn } from '../access'
import { lines, link, links, richHeading, upload } from '../fields/helpers'
import { hrefField } from '../fields/links'
import { tjekInterneLinks } from '../lib/linkTjek'
import { buildOnGlobalPublish } from '../hooks/netlifyBuild'
import { applyRequired, type ValgfriHvis } from '../fields/paakraevet'
import { tjekFasteTekster } from '../fields/fasteTekster'

/** En gruppe behøver ingen personer skrevet her, når der er medarbejdere med samme gruppe i samlingen. */
const harMedarbejdere: ValgfriHvis = async ({ siblingData, req }) => {
  const title = typeof siblingData?.title === 'string' ? siblingData.title.trim() : ''
  const r = req as { payload?: { count: (a: object) => Promise<{ totalDocs: number }> } } | undefined
  if (!title || !r?.payload) return false
  const { totalDocs } = await r.payload.count({ collection: 'medarbejdere', where: { gruppe: { equals: title } }, overrideAccess: true })
  return totalDocs > 0
}
import paakraevet from '../blocks/paakraevet.json'
import { offentligLaesning } from '../lib/toFaktor'
import { previewSiteUrl } from '../lib/preview'

/* Svarer til src/content/site/site.json: menu, kontakt, footer og medarbejdere. */
export const Site: GlobalConfig = {
  slug: 'site',
  label: 'Site (menu, kontakt og footer)',
  // "Forhåndsvisning": forsiden på preview-sitet med kladden af Site.
  ...(previewSiteUrl() ? { admin: { preview: () => `${previewSiteUrl()}/` } } : {}),
  versions: { drafts: { schedulePublish: true }, max: 50 },
  // Websitet læser uden login: to-trins-login må ikke kræves for at læse (src/lib/toFaktor.ts).
  // Anonyme (websitet) får kun den udgivne udgave, også med ?draft=true; kladden kræver login eller preview-nøglen.
  custom: offentligLaesning,
  access: { read: publishedOrLoggedIn, update: isLoggedIn, readVersions: isLoggedIn },
  hooks: { beforeChange: [tjekFasteTekster as never, tjekInterneLinks], afterChange: [buildOnGlobalPublish] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Generelt',
          fields: [
            upload('logo', 'Logo', true),
            { name: 'tagline', label: 'Tagline', type: 'text' },
            link('phone', 'Telefon'),
            { name: 'email', label: 'Mail', type: 'text' },
            link('cta', 'Knap i headeren'),
          ],
        },
        {
          label: 'Menu',
          fields: [
            {
              name: 'menu',
              label: 'Hovedmenu',
              type: 'array',
              fields: [
                { name: 'label', label: 'Tekst', type: 'text' },
                hrefField(),
                { name: 'allLabel', label: 'Linket under introen i mega menuen', type: 'text' },
                { name: 'intro', label: 'Kort tekst i mega menuen', type: 'textarea' },
                { ...links('children', 'Undersider i mega menuen'), admin: { description: 'Kun sider, der findes' } },
                {
                  name: 'cards',
                  label: 'Billeder i mega menuen (4:5)',
                  type: 'array',
                  fields: [
                    { name: 'kicker', label: 'Lille tekst', type: 'text' },
                    { name: 'title', label: 'Titel', type: 'text' },
                    hrefField(),
                    { name: 'image', label: 'Billede', type: 'group', fields: [upload('src'), { name: 'alt', label: 'Alt-tekst', type: 'text' }] },
                  ],
                },
              ],
            },
            links('megaLinks', 'Små links i mega menuen'),
          ],
        },
        {
          label: 'Footer',
          fields: [
            {
              name: 'locations',
              label: 'Adresser',
              type: 'array',
              fields: [
                { name: 'name', label: 'Navn', type: 'text' },
                lines('lines', 'Linjer'),
                { name: 'phone', label: 'Telefon', type: 'text' },
                { name: 'email', label: 'Mail', type: 'text' },
              ],
            },
            links('legal', 'Juridiske links'),
          ],
        },
        {
          // Gemmes som `seo` (som site.seo i zod). Tomme felter = websitets standard.
          name: 'seo',
          label: 'SEO',
          description: 'Oplysninger om MarkOn til Google, deling og AI-søgning (strukturerede data og llms.txt).',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'siteName', label: 'Websitets navn', type: 'text', admin: { placeholder: 'MarkOn', description: 'Tom = MarkOn.' } },
                {
                  name: 'siteUrl',
                  label: 'Websitets adresse',
                  type: 'text',
                  validate: (value: unknown) =>
                    !value || (typeof value === 'string' && /^https?:\/\/[^\s/]+\/?$/.test(value.trim())) ||
                    'Skriv hele adressen uden sti, fx https://markon.dk.',
                  admin: {
                    placeholder: 'https://markon-dk.netlify.app',
                    description: 'Bruges til canonical, sitemap og delingslinks. Ret den, når det rigtige domæne er sat op. Tom = https://markon-dk.netlify.app.',
                  },
                },
              ],
            },
            {
              ...upload('defaultOgImage', 'Standard-delingsbillede'),
              admin: { description: 'Bruges, når en side deles og hverken har sit eget delingsbillede eller et billede i toppen. 1200 × 630 px.' },
            },
            {
              type: 'row',
              fields: [
                { name: 'legalName', label: 'Juridisk navn', type: 'text', admin: { placeholder: 'MarkOn A/S' } },
                { name: 'vatId', label: 'CVR-nummer', type: 'text' },
              ],
            },
            {
              name: 'description',
              label: 'Kort beskrivelse af MarkOn',
              type: 'textarea',
              admin: { description: '1-2 sætninger. Bruges i strukturerede data og øverst i llms.txt. Tom = forsidens SEO-beskrivelse.' },
            },
            {
              name: 'sameAs',
              label: 'Profiler',
              type: 'array',
              labels: { singular: 'Profil', plural: 'Profiler' },
              admin: { description: 'MarkOns profiler, fx LinkedIn og Instagram. Fortæller Google, at de hører til MarkOn.' },
              fields: [
                {
                  name: 'linje',
                  label: 'Adresse',
                  type: 'text',
                  required: true,
                  validate: (value: unknown) =>
                    (typeof value === 'string' && /^https?:\/\/\S+$/.test(value.trim())) || 'Skriv hele adressen, fx https://www.linkedin.com/company/…',
                },
              ],
            },
          ],
        },
        {
          // Gemmes som `banner` (som site.banner i zod). Websitet viser det øverst på alle sider i perioden.
          name: 'banner',
          label: 'Banner',
          description:
            'En smal linje øverst på alle sider, fx om leveringstider op til jul. Websitet viser den kun fra start til slut (dansk tid). Efter slut forsvinder den ved næste build, og besøgende ser den ikke længere.',
          fields: [
            { name: 'aktiv', label: 'Vis banneret', type: 'checkbox', defaultValue: false },
            {
              ...richHeading('tekst', 'Tekst', 'Kort, én linje. Fx "Bestil julegaverne inden **1. december**".'),
              validate: (value: unknown, { siblingData }: { siblingData?: { aktiv?: boolean } }) =>
                !siblingData?.aktiv || (typeof value === 'string' && value.trim() !== '') || 'Skriv en tekst, eller slå banneret fra.',
            } as never,
            link('link', 'Link (valgfrit)', {
              admin: { description: 'Fx "Se julegaverne" og /firmajulegaver/. Tom = ingen link.' },
            }),
            {
              type: 'row',
              fields: [
                {
                  name: 'start',
                  label: 'Start',
                  type: 'date',
                  admin: { date: { pickerAppearance: 'dayAndTime', timeFormat: 'HH:mm', displayFormat: 'd. MMM yyyy HH:mm' }, description: 'Dansk tid. Tom = med det samme.' },
                },
                {
                  name: 'slut',
                  label: 'Slut',
                  type: 'date',
                  validate: (value: unknown, { siblingData }: { siblingData?: { start?: string | null } }) =>
                    !value || !siblingData?.start || new Date(String(value)) > new Date(siblingData.start) || 'Slut skal ligge efter start.',
                  admin: { date: { pickerAppearance: 'dayAndTime', timeFormat: 'HH:mm', displayFormat: 'd. MMM yyyy HH:mm' }, description: 'Dansk tid. Tom = til du slår det fra.' },
                },
              ],
            },
          ],
        },
        {
          // Gemmes som `tracking`. Tomme felter = intet ekstra på websitet.
          name: 'tracking',
          label: 'Tracking',
          description:
            'Google Tag Manager og cookiebanner. Websitet sætter Googles samtykketilstand (Consent Mode v2) til "nægtet", indtil den besøgende har sagt ja i cookiebanneret. Intet indsættes, før GTM-ID er udfyldt.',
          fields: [
            {
              name: 'gtmId',
              label: 'Google Tag Manager-ID',
              type: 'text',
              validate: (value: unknown) =>
                !value || (typeof value === 'string' && /^GTM-[A-Z0-9]{4,12}$/.test(value.trim())) || 'Skriv ID\'et fra Tag Manager, fx GTM-AB12CD3 (store bogstaver).',
              admin: { placeholder: 'GTM-XXXXXXX', description: 'Står øverst i Tag Manager ved containeren (tagmanager.google.com).' },
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'cmp',
                  label: 'Cookiebanner',
                  type: 'select',
                  defaultValue: 'ingen',
                  options: [
                    { label: 'Ingen', value: 'ingen' },
                    { label: 'Cookiebot', value: 'cookiebot' },
                    { label: 'Cookie Information', value: 'cookieinformation' },
                  ],
                  admin: {
                    description:
                      'Udbyderen, der viser cookiebanneret og giver samtykket videre til Google. Cookie Information kender websitet på domænet, så den skal ikke have et ID.',
                  },
                },
                {
                  name: 'cmpId',
                  label: 'Cookiebot-ID (CBID)',
                  type: 'text',
                  validate: (value: unknown, { siblingData }: { siblingData?: { cmp?: string } }) => {
                    if (siblingData?.cmp !== 'cookiebot') return true
                    return (
                      (typeof value === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value.trim())) ||
                      'Skriv Cookiebot-ID\'et (Domain Group ID), fx 1a2b3c4d-…, fra Cookiebot → Settings → Your scripts.'
                    )
                  },
                  admin: {
                    condition: (_data, siblingData) => siblingData?.cmp === 'cookiebot',
                    description: 'Cookiebot → Settings → Your scripts (Domain Group ID).',
                  },
                },
              ],
            },
          ],
        },
        {
          label: 'Medarbejdere',
          fields: [
            {
              name: 'staff',
              label: 'Grupper',
              type: 'array',
              admin: {
                description:
                  'Mød holdet på Om os og Kontakt, i denne rækkefølge ("Ledelse og salg" først). Personerne redigeres i Indhold → Medarbejdere: en gruppe viser de medarbejdere, hvis "Gruppe" hedder det samme. Medarbejdere i en gruppe, der ikke står her, kommer til sidst.',
              },
              fields: [
                { name: 'title', label: 'Gruppe', type: 'text' },
                {
                  name: 'people',
                  label: 'Personer skrevet direkte (gammel måde)',
                  type: 'array',
                  custom: { valgfriHvis: harMedarbejdere },
                  admin: {
                    initCollapsed: true,
                    description: 'Bruges kun, hvis ingen medarbejdere i Indhold → Medarbejdere har denne gruppe. Ret hellere personerne der.',
                  },
                  fields: [
                    { name: 'name', label: 'Navn', type: 'text' },
                    { name: 'role', label: 'Rolle', type: 'text' },
                    { name: 'photo', label: 'Foto', type: 'group', fields: [upload('src'), { name: 'alt', label: 'Alt-tekst', type: 'text' }] },
                    { name: 'phone', label: 'Telefon', type: 'group', fields: [{ name: 'label', label: 'Visning', type: 'text' }, { name: 'number', label: 'Nummer', type: 'text' }] },
                    { name: 'email', label: 'Mail', type: 'text' },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}

// Samme påkrævede felter som websitet (src/content.config.ts).
export const siteMangler = applyRequired(Site.fields, paakraevet.site as never)
