import type { Field, TextField, TextareaField } from 'payload'
import { text as tekstValidering } from 'payload/shared'

/*
 * Felttyper med hjælp i admin. Dataformen er den samme som før (en tekst), så websitet ikke mærker noget.
 *
 * - hrefField: et link. Man kan vælge en side fra en søgbar liste (indsætter sidens URL) eller skrive
 *   en ekstern adresse, tel:, mailto: eller #. Når en side skifter URL, retter CMS'et alle href-felter
 *   (src/lib/linksFoelger.ts).
 * - formateret(): tekst, som websitet sender gennem rich()/richText() (src/lib/rich.ts i Astro), og som
 *   derfor kan have **fed**, *kursiv* og [links](/side/). Feltet får knapperne Fed, Kursiv og Link.
 *   Brug den kun på felter, hvor komponenten faktisk formaterer teksten, ellers vises markeringen rå.
 */

export const LINK_VAELGER = '/components/LinkVaelger#LinkVaelger'
export const FORMAT_FELT = '/components/FormatFelt#FormatFelt'

/** Tilladte links: en sti på websitet, #, http(s), mailto: og tel:. Aldrig fx javascript: (samme regel i src/content.config.ts). */
export const SIKKER_HREF = /^(\/|#|https?:\/\/|mailto:|tel:)/i

export const hrefValid = (value: unknown): true | string =>
  value == null || value === '' || (typeof value === 'string' && SIKKER_HREF.test(value)) ||
  'Linket skal starte med / (en side på websitet), #, https://, http://, mailto: eller tel:.'

type HrefExtra = { admin?: TextField['admin']; validate?: TextField['validate']; required?: boolean; custom?: TextField['custom'] }

export const hrefField = (name = 'href', label = 'Link', extra: HrefExtra = {}): TextField => ({
  name,
  label,
  type: 'text',
  ...(extra as object),
  validate: ((value: unknown, args: unknown) => {
    const ok = hrefValid(value)
    if (ok !== true) return ok
    // Ellers Payloads eget tjek (påkrævet, længde) eller feltets eget.
    return ((extra.validate ?? tekstValidering) as (v: unknown, a: unknown) => unknown)(value, args)
  }) as never,
  admin: {
    description: 'Vælg en side, eller skriv fx https://…, tel:+4586198686, mailto:… eller #.',
    ...(extra.admin ?? {}),
    components: { ...(extra.admin?.components ?? {}), Field: LINK_VAELGER },
  },
})

/** Giver et tekst- eller tekstområdefelt knapperne Fed, Kursiv og Link. */
export function formateret<F extends Field>(field: F): F {
  const f = field as unknown as TextField | TextareaField
  if (f.type !== 'text' && f.type !== 'textarea') return field
  return {
    ...field,
    admin: { ...(f.admin ?? {}), components: { ...((f.admin as { components?: object })?.components ?? {}), Field: FORMAT_FELT } },
  } as F
}
