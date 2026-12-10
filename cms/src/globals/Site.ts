import type { GlobalConfig } from 'payload'
import { isLoggedIn } from '../access'
import { lines, link, links, upload } from '../fields/helpers'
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

/* Svarer til src/content/site/site.json: menu, kontakt, footer og medarbejdere. */
export const Site: GlobalConfig = {
  slug: 'site',
  label: 'Site (menu, kontakt og footer)',
  versions: { drafts: { schedulePublish: false }, max: 50 },
  access: { read: () => true, update: isLoggedIn, readVersions: isLoggedIn },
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
