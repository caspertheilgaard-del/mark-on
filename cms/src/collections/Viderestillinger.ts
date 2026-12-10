import type { CollectionConfig, PayloadRequest } from 'payload'
import { isLoggedIn } from '../access'
import { buildOnChange, buildOnDeleteAlways } from '../hooks/netlifyBuild'
import { offentligLaesning } from '../lib/toFaktor'

/*
 * Viderestillinger (301/302), fx fra det gamle websites adresser til de nye.
 * Websitet skriver de aktive i Netlifys _redirects-fil, når det bygges
 * (src/integrations/viderestillinger.mjs). Ændringer starter et nyt build.
 */

/** "/gammel-side" og "/gammel-side/" er den samme adresse for Netlify. */
const key = (p: string) => p.trim().replace(/\/+$/, '') || '/'

type Rule = { id?: number | string; fra?: string | null; til?: string | null; aktiv?: boolean | null }

/** Fører kæden fra `start` tilbage til `start`? Returnerer kæden, hvis den gør. */
function findLoop(rules: Rule[], start: string): string[] | undefined {
  const next = new Map<string, string>()
  for (const r of rules) if (r.fra && r.til?.trim().startsWith('/')) next.set(key(r.fra), key(r.til))
  const chain = [start]
  let cur = next.get(start)
  while (cur && !chain.includes(cur)) {
    chain.push(cur)
    cur = next.get(cur)
  }
  return cur === start ? [...chain, start] : undefined
}

async function otherActive(req: PayloadRequest, id?: number | string) {
  const { docs } = await req.payload.find({
    collection: 'viderestillinger' as never,
    where: { aktiv: { equals: true } },
    limit: 0,
    pagination: false,
    depth: 0,
    req,
    overrideAccess: true,
  })
  return (docs as Rule[]).filter((d) => d.id !== id)
}

export const Viderestillinger: CollectionConfig = {
  slug: 'viderestillinger',
  labels: { singular: 'Viderestilling', plural: 'Viderestillinger' },
  admin: {
    group: 'Indstillinger',
    useAsTitle: 'fra',
    defaultColumns: ['fra', 'til', 'type', 'aktiv', 'updatedAt'],
    description:
      'Sender besøgende og Google videre fra en gammel adresse til en ny, fx når en side er flyttet. Gælder fra næste build af websitet.',
  },
  // Websitet læser uden login: to-trins-login må ikke kræves for at læse (src/lib/toFaktor.ts).
  custom: offentligLaesning,
  access: { read: () => true, create: isLoggedIn, update: isLoggedIn, delete: isLoggedIn },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (data && typeof data.fra === 'string') data.fra = data.fra.trim()
        if (data && typeof data.til === 'string') data.til = data.til.trim()
        return data
      },
    ],
    afterChange: [buildOnChange],
    afterDelete: [buildOnDeleteAlways],
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'fra',
          label: 'Fra (gammel adresse)',
          type: 'text',
          required: true,
          unique: true,
          index: true,
          validate: async (value: unknown, { req, id }: { req: PayloadRequest; id?: number | string }) => {
            if (typeof value !== 'string' || !value.trim()) return 'Skriv den gamle adresse, fx /gammel-side/.'
            if (!value.startsWith('/')) return 'Skal starte med /, fx /gammel-side/ (uden domænet).'
            if (/\s/.test(value)) return 'Adressen må ikke have mellemrum.'
            const dup = (await otherActive(req, id)).find((r) => r.fra && key(r.fra) === key(value))
            if (dup) return `Der er allerede en viderestilling fra ${dup.fra}.`
            return true
          },
          admin: { description: 'Fx /gammel-side/. Uden domænet.' },
        },
        {
          name: 'til',
          label: 'Til (ny adresse)',
          type: 'text',
          required: true,
          validate: async (
            value: unknown,
            { req, id, siblingData }: { req: PayloadRequest; id?: number | string; siblingData: Rule },
          ) => {
            if (typeof value !== 'string' || !value.trim()) return 'Skriv den nye adresse, fx /firmagaver/.'
            const til = value.trim()
            if (!(til.startsWith('/') || /^https?:\/\/\S+$/.test(til)) || /\s/.test(til))
              return 'Skal starte med / (en side på websitet) eller https:// (et andet website).'
            const fra = siblingData?.fra?.trim()
            if (!fra) return true
            if (key(fra) === key(til)) return 'Fra og til er den samme adresse.'
            if (siblingData?.aktiv === false) return true
            const rules = [...(await otherActive(req, id)), { fra, til }]
            const loop = findLoop(rules, key(fra))
            if (loop) return `Det giver en løkke: ${loop.join(' → ')}. Ret en af viderestillingerne.`
            return true
          },
          admin: { description: 'Fx /firmagaver/ eller https://… til et andet website.' },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'type',
          label: 'Type',
          type: 'select',
          defaultValue: '301',
          required: true,
          options: [
            { label: 'Permanent (301)', value: '301' },
            { label: 'Midlertidig (302)', value: '302' },
          ],
          admin: { description: 'Brug 301, når siden er flyttet for altid. Så følger Google med.' },
        },
        {
          name: 'aktiv',
          label: 'Aktiv',
          type: 'checkbox',
          defaultValue: true,
          admin: { description: 'Slå fra for at sætte viderestillingen på pause uden at slette den.' },
        },
      ],
    },
  ],
}
