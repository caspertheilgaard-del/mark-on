import type { GlobalConfig } from 'payload'
import { isLoggedIn } from '../access'
import { NAME_RE } from '../fields/fasteTekster'
import { buildOnGlobalChange } from '../hooks/netlifyBuild'
import { offentligLaesning } from '../lib/toFaktor'

/*
 * Faste tekster, fx telefonnummer og julegavefrist. Skriv {navn} i en tekst på en side eller i Site,
 * så sættes værdien ind, når websitet bygges. Ret værdien her, så følger alle steder med.
 */
export const FasteTekster: GlobalConfig = {
  slug: 'faste-tekster',
  label: 'Faste tekster',
  admin: {
    group: 'Indhold',
    description:
      'Skriv {navn} i en tekst på en side eller i Site, fx "Ring på {telefon}". Ved build sættes værdien ind. Navne: små bogstaver, tal og bindestreger. Pladsholdere i firkantede parenteser, fx [ANTAL], påvirkes ikke.',
  },
  // Websitet læser uden login: to-trins-login må ikke kræves for at læse (src/lib/toFaktor.ts).
  custom: offentligLaesning,
  access: { read: () => true, update: isLoggedIn },
  hooks: { afterChange: [buildOnGlobalChange] },
  fields: [
    {
      name: 'tekster',
      label: 'Tekster',
      type: 'array',
      labels: { singular: 'Tekst', plural: 'Tekster' },
      admin: { initCollapsed: false, components: { RowLabel: '/components/FastTekstRowLabel#FastTekstRowLabel' } },
      validate: (value: unknown) => {
        const names = ((value as { navn?: string }[] | null) ?? []).map((r) => r?.navn).filter(Boolean)
        const dup = names.find((n, i) => names.indexOf(n) !== i)
        return dup ? `{${dup}} står der to gange. Hvert navn må kun bruges én gang.` : true
      },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'navn',
              label: 'Navn',
              type: 'text',
              required: true,
              admin: { width: '30%', description: 'Fx telefon. Skrives som {telefon} i teksterne.' },
              validate: (value: unknown) =>
                (typeof value === 'string' && NAME_RE.test(value)) || 'Brug små bogstaver, tal og bindestreger, og start med et bogstav, fx julegavefrist.',
            },
            { name: 'vaerdi', label: 'Værdi', type: 'text', required: true, admin: { width: '70%', description: 'Teksten, der sættes ind.' } },
          ],
        },
        { name: 'note', label: 'Note', type: 'text', admin: { description: 'Valgfrit: hvad bruges den til, og hvem ved, hvornår den skal rettes?' } },
      ],
    },
  ],
}
