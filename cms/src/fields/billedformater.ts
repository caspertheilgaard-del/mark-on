import type { Block, CollectionConfig, Field, GlobalConfig, UploadField } from 'payload'

/*
 * Advarsel ved billedfelter, når billedets format ikke passer til, hvor det vises (fx 4:5 i billedkort).
 * Det er kun en advarsel: billedet kan stadig bruges, og websitet beskærer det (brug fokuspunktet i Medier).
 *
 * Kortet herunder: nøglen er feltets sti af navne. Inde i en sektion starter stien ved sektionstypen
 * (fx "cards.cards.image.src"), ellers ved samlingen eller globalen (fx "site.seo.defaultOgImage").
 * Array-numre og felter uden navn (rækker, faner uden navn) er ikke med.
 * forhold = bredde / højde som [b, h]. minBredde = anbefalet mindste bredde i px (kun advarsel).
 * Felter, der ikke står her, får ingen advarsel (fx Case-mosaikken, hvor formatet skifter).
 */
export type Format = { forhold?: [number, number]; minBredde?: number; hvor: string }

const KORT: Format = { forhold: [4, 5], hvor: 'billedkort (4:5)' }

export const BILLEDFORMATER: Record<string, Format> = {
  // Toppen
  'heroImage.image.src': { forhold: [4, 5], hvor: 'toppen (4:5)' },
  'heroCollage.images.src': { forhold: [3, 4], hvor: 'collagen i toppen (3:4, det tredje vises rundt)' },
  'heroSwap.images.billede': { forhold: [4, 5], hvor: 'de skiftende billeder i toppen (4:5)' },
  'heroVideo.poster.src': { forhold: [4, 5], hvor: 'stillbilledet til videoen i toppen (4:5)' },
  // Sektioner
  'cards.cards.image.src': KORT,
  'cards.gallery.src': KORT,
  'tiles.tiles.image.src': KORT,
  'tiles.tiles.swap.images.billede': KORT,
  'carousel.items.image.src': { forhold: [4, 5], hvor: 'karrusellen (4:5)' },
  'caseList.items.image.src': { forhold: [4, 5], hvor: 'case-gitteret (4:5)' },
  'case.image.src': { forhold: [21, 9], hvor: 'case-båndet (21:9)', minBredde: 1280 },
  'productGroups.items.image.src': KORT,
  'products.items.image.src': KORT,
  'info.gallery.src': KORT,
  'team.members.photo.src': { forhold: [3, 4], hvor: 'holdet (3:4)' },
  'product.gallery.src': { forhold: [1, 1], hvor: 'produktbillederne (1:1)' },
  // Samlinger og Site
  'cases.image.src': { forhold: [4, 5], hvor: 'cases (4:5 i case-gitteret)' },
  'medarbejdere.photo.src': { forhold: [1, 1], hvor: 'Mød holdet (rundt, 1:1)' },
  'site.staff.people.photo.src': { forhold: [1, 1], hvor: 'Mød holdet (rundt, 1:1)' },
  'site.menu.cards.image.src': { forhold: [4, 5], hvor: 'mega menuen (4:5)' },
  // Delingsbilleder (Facebook, LinkedIn osv.)
  'sider.seo.ogImage': { forhold: [1200, 630], minBredde: 1200, hvor: 'delingsbilledet (1200 × 630 px)' },
  'site.seo.defaultOgImage': { forhold: [1200, 630], minBredde: 1200, hvor: 'delingsbilledet (1200 × 630 px)' },
}

export const BILLED_FORMAT = '/components/BilledFormat#BilledFormat'

/** Alle billedfelter, som stierne ser ud (til at holde kortet ved lige). */
export const fundneStier: string[] = []

function walk(fields: Field[], sti: string[]) {
  for (const f of fields) {
    const navn = 'name' in f && f.name ? [...sti, f.name] : sti
    if (f.type === 'upload' && (f as UploadField).relationTo === 'medier') {
      const key = navn.join('.')
      fundneStier.push(key)
      const format = BILLEDFORMATER[key]
      if (format) {
        const u = f as UploadField
        u.admin = { ...(u.admin ?? {}), components: { ...(u.admin?.components ?? {}), afterInput: [{ path: BILLED_FORMAT, clientProps: { format } }] } }
      }
      continue
    }
    if (f.type === 'blocks') {
      for (const b of (f.blocks ?? []) as Block[]) walk(b.fields, [b.slug])
      continue
    }
    if (f.type === 'tabs') {
      for (const t of f.tabs) walk(t.fields, 'name' in t && t.name ? [...sti, t.name] : sti)
      continue
    }
    if ('fields' in f && Array.isArray(f.fields)) walk(f.fields as Field[], navn)
  }
}

/** Sætter advarslen på billedfelterne i alle samlinger og globaler (kaldes én gang i payload.config.ts). */
export function tilfoejBilledformater(collections: CollectionConfig[], globals: GlobalConfig[]) {
  for (const c of collections) walk(c.fields, [c.slug])
  for (const g of globals) walk(g.fields, [g.slug])
}
