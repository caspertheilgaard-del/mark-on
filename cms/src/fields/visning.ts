import type { Block, Field } from 'payload'
import { DEFAULT_LEVELS, LEVELS, type Level } from './overskrifter'

/*
 * "Visning" nederst i hver sektion: skjul på mobil/tablet (og et overskriftsniveau, der ikke kan stå ved overskriften).
 * Felterne ligger på blokniveau (headingLevel, subheadingLevel, hideOn) som i zod-skemaet;
 * den sammenklappede boks er kun til visning i admin.
 */

const levelOptions = LEVELS.map((l) => ({ label: l.toUpperCase(), value: l }))

export const hideOnField = (description = 'Sektionen vises ikke på de valgte skærme. Mobil er under 641 px, tablet 641-1100 px.'): Field => ({
  name: 'hideOn',
  label: 'Skjul på',
  type: 'select',
  hasMany: true,
  options: [
    { label: 'Mobil', value: 'mobile' },
    { label: 'Tablet', value: 'tablet' },
  ],
  admin: { description },
})

const level = (name: 'headingLevel' | 'subheadingLevel', label: string, standard: Level, what: string, width?: string): Field => ({
  name,
  label,
  type: 'select',
  options: levelOptions,
  admin: {
    description: width
      ? `Tom = ${standard.toUpperCase()}. Kun for Google og skærmlæsere, ikke udseendet.`
      : `Tom = ${standard.toUpperCase()}. Ændrer kun ${what} i sidens opbygning (for Google og skærmlæsere), ikke udseendet.`,
    isClearable: true,
    placeholder: `${standard.toUpperCase()} (standard)`,
    ...(width ? { width } : {}),
  },
})

const overskriftsniveau = (standard: Level, width?: string) => level('headingLevel', 'Niveau', standard, 'overskriftens niveau', width)
const kortniveau = (standard: Level) =>
  level('subheadingLevel', 'Niveau for overskrifterne herunder', standard, 'niveauet for overskrifterne i kort, punkter og spørgsmål')

type Placeret = { fields: Field[]; heading: boolean; sub: boolean }

/*
 * Overskriftsniveauet står lige ved siden af sektionens overskrift (H1-H6), og niveauet for kortenes, punkternes
 * og spørgsmålenes overskrifter står lige over listen med dem. Det er kun placeringen i admin: felterne ligger stadig
 * på blokniveau (headingLevel, subheadingLevel), så data og database er uændrede. Kan et felt ikke placeres, kommer
 * det i boksen "Visning".
 */
function placerNiveauer(b: Block): Placeret {
  const def = DEFAULT_LEVELS[b.slug] ?? {}
  const fields = [...b.fields]
  let heading = false
  let sub = false
  if (def.heading) {
    const i = fields.findIndex((f) => 'name' in f && f.name === 'heading')
    if (i >= 0) {
      const h = fields[i] as Field & { admin?: Record<string, unknown> }
      fields[i] = { type: 'row', fields: [{ ...h, admin: { ...h.admin, width: '75%' } } as Field, overskriftsniveau(def.heading, '25%')] }
      heading = true
    }
  }
  if (def.sub) {
    const i = fields.findIndex((f) => f.type === 'array')
    if (i >= 0) {
      fields.splice(i, 0, kortniveau(def.sub))
      sub = true
    }
  }
  return { fields, heading, sub }
}

/** Blokkens felter med overskriftsniveauerne ved overskrifterne og boksen "Visning" nederst. */
export function medVisning(b: Block): Field[] {
  const p = placerNiveauer(b)
  return [...p.fields, visning(b.slug, { heading: !p.heading, sub: !p.sub })]
}

/** Boksen "Visning" til en blok: skjul på mobil/tablet og de overskriftsniveauer, der ikke står ved overskrifterne. */
export function visning(blockType: string, medtag: { heading: boolean; sub: boolean } = { heading: true, sub: true }): Field {
  const def = DEFAULT_LEVELS[blockType] ?? {}
  const fields: Field[] = []
  if (def.heading && medtag.heading) fields.push(level('headingLevel', 'Overskriftsniveau', def.heading, 'overskriftens niveau'))
  if (def.sub && medtag.sub) fields.push(level('subheadingLevel', 'Niveau for kortenes overskrifter', def.sub, 'niveauet for overskrifterne i kort, punkter og spørgsmål'))
  fields.push(hideOnField())
  return {
    type: 'collapsible',
    label: 'Visning',
    admin: { initCollapsed: true, description: fields.length > 1 ? 'Overskriftsniveau og skjul på mobil eller tablet.' : 'Skjul på mobil eller tablet.' },
    fields: fields.length > 1 ? [{ type: 'row', fields }] : fields,
  }
}
