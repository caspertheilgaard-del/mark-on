import type { Field } from 'payload'
import { DEFAULT_LEVELS, LEVELS, type Level } from './overskrifter'

/*
 * "Visning" nederst i hver sektion: overskriftsniveau og skjul på mobil/tablet.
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

const level = (name: 'headingLevel' | 'subheadingLevel', label: string, standard: Level, what: string): Field => ({
  name,
  label,
  type: 'select',
  options: levelOptions,
  admin: {
    description: `Tom = ${standard.toUpperCase()}. Ændrer kun ${what} i sidens opbygning (for Google og skærmlæsere), ikke udseendet.`,
    isClearable: true,
  },
})

/** Boksen "Visning" til en blok. Overskriftsfelterne kommer kun med, hvis komponenten bruger dem. */
export function visning(blockType: string): Field {
  const def = DEFAULT_LEVELS[blockType] ?? {}
  const fields: Field[] = []
  if (def.heading) fields.push(level('headingLevel', 'Overskriftsniveau', def.heading, 'overskriftens niveau'))
  if (def.sub) fields.push(level('subheadingLevel', 'Niveau for kortenes overskrifter', def.sub, 'niveauet for overskrifterne i kort, punkter og spørgsmål'))
  fields.push(hideOnField())
  return {
    type: 'collapsible',
    label: 'Visning',
    admin: { initCollapsed: true, description: 'Overskriftsniveau og skjul på mobil eller tablet.' },
    fields: fields.length > 1 ? [{ type: 'row', fields }] : fields,
  }
}
