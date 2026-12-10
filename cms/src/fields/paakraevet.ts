import type { Field, Validate } from 'payload'
import * as validators from 'payload/shared'

/*
 * Kræver de felter, som websitet kræver (src/content.config.ts), før en side eller Site kan
 * offentliggøres. Listen står i src/blocks/paakraevet.json og laves med `npm run felter`.
 * Kladder må gerne være ufærdige: Payload tjekker ikke felterne, når der gemmes som kladde.
 *
 * always:   feltet skal udfyldes (lister: mindst én række)
 * ifFilled: feltet skal udfyldes, når noget andet i samme gruppe er udfyldt (fx en knap med tekst,
 *           men uden link). En helt tom gruppe er fin.
 */

export type Node = { mode?: 'always' | 'ifFilled'; fields?: Spec; blocks?: Record<string, Spec> }
export type Spec = { [field: string]: Node }

const MSG = 'Skal udfyldes, før siden kan offentliggøres.'
const MSG_GROUP = 'Skal udfyldes, når resten af gruppen er udfyldt.'

type AnyField = Field & { name?: string; fields?: Field[]; tabs?: { name?: string; fields: Field[] }[]; blocks?: { slug: string; fields: Field[] }[]; validate?: Validate; required?: boolean; defaultValue?: unknown }

const isEmpty = (v: unknown): boolean => {
  if (v === null || v === undefined) return true
  if (typeof v === 'string') return v.trim() === ''
  if (typeof v === 'number') return false
  if (Array.isArray(v)) return v.length === 0
  if (typeof v === 'object') return Object.values(v as object).every(isEmpty)
  return false
}

/** Navngivne felter på samme niveau (rækker, faner uden navn og lignende pakkes ud). */
function named(fields: Field[]): AnyField[] {
  const out: AnyField[] = []
  for (const f of fields as AnyField[]) {
    if (f.name) out.push(f)
    else if (f.type === 'tabs') for (const tab of f.tabs ?? []) tab.name ? out.push({ ...(tab as object), type: 'group' } as AnyField) : out.push(...named(tab.fields))
    else if (f.fields) out.push(...named(f.fields))
  }
  return out
}

const defaultValidator = (type: string): Validate | undefined => (validators as unknown as Record<string, Validate>)[type]

const done = new WeakSet<object>()

/** Sætter kravene på felterne. Returnerer stier fra listen, som ikke findes i CMS'et. */
export function applyRequired(fields: Field[], spec: Spec, at = ''): string[] {
  const missing: string[] = []
  const level = named(fields)
  for (const [key, node] of Object.entries(spec)) {
    const path = at ? `${at}.${key}` : key
    const field = level.find((f) => f.name === key)
    if (!field) { missing.push(path); continue }
    if (done.has(field)) continue

    if (node.mode === 'always') {
      if (field.validate) {
        const orig = field.validate
        field.validate = ((value: unknown, options: unknown) => (isEmpty(value) ? MSG : orig(value as never, options as never))) as Validate
      }
      field.required = true
    } else if (node.mode === 'ifFilled') {
      const orig = field.validate ?? defaultValidator(field.type)
      const self = field.name
      const siblings = level.filter((f) => f.name !== self)
      field.validate = ((value: unknown, options: { siblingData?: Record<string, unknown> }) => {
        const filled = siblings.some((s) => {
          const v = options?.siblingData?.[s.name as string]
          return !isEmpty(v) && v !== s.defaultValue
        })
        if (filled && isEmpty(value)) return MSG_GROUP
        return orig ? orig(value as never, options as never) : true
      }) as Validate
    }

    if (node.fields) {
      const inner = (field as AnyField).fields
      if (inner) missing.push(...applyRequired(inner, node.fields, path))
      else missing.push(`${path}.*`)
    }
    if (node.blocks) {
      for (const [slug, blockSpec] of Object.entries(node.blocks)) {
        const block = (field as AnyField).blocks?.find((b) => b.slug === slug)
        if (!block) { missing.push(`${path}[${slug}]`); continue }
        missing.push(...applyRequired(block.fields, blockSpec, `${path}[${slug}]`))
      }
    }
    done.add(field)
  }
  return missing
}
