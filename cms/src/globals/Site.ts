import type { GlobalConfig } from 'payload'
import { isLoggedIn } from '../access'
import { lines, link, links, upload } from '../fields/helpers'
import { buildOnGlobalPublish } from '../hooks/netlifyBuild'
import { applyRequired } from '../fields/paakraevet'
import paakraevet from '../blocks/paakraevet.json'

/* Svarer til src/content/site/site.json: menu, kontakt, footer og medarbejdere. */
export const Site: GlobalConfig = {
  slug: 'site',
  label: 'Site (menu, kontakt og footer)',
  versions: { drafts: { schedulePublish: false }, max: 50 },
  access: { read: () => true, update: isLoggedIn, readVersions: isLoggedIn },
  hooks: { afterChange: [buildOnGlobalPublish] },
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
                { name: 'href', label: 'Link', type: 'text' },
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
                    { name: 'href', label: 'Link', type: 'text' },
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
          label: 'Medarbejdere',
          fields: [
            {
              name: 'staff',
              label: 'Grupper',
              type: 'array',
              admin: { description: 'Mød holdet på Om os og Kontakt. "Ledelse og salg" først.' },
              fields: [
                { name: 'title', label: 'Gruppe', type: 'text' },
                {
                  name: 'people',
                  label: 'Personer',
                  type: 'array',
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
