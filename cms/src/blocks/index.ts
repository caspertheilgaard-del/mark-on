import type { Block } from 'payload'
import {
  checkbox,
  imageList,
  lines,
  link,
  links,
  media,
  mediaFields,
  number,
  select,
  text,
  textarea,
} from '../fields/helpers'
import { hideOnField, visning } from '../fields/visning'

/*
 * Én blok pr. sektionstype i src/content.config.ts (Astro). Blokkens slug er sektionens `type`,
 * og felterne har de samme navne. Ændres et felt her, skal zod-skemaet og komponenten i
 * src/components/blocks/ følge med.
 */

// Toppens billede: én af fire slags (hedder `media.kind` i zod). Kan skjules på mobil/tablet (hele billedområdet).
const hideMedia = hideOnField('Billedet i toppen vises ikke på de valgte skærme, så teksten får pladsen. Mobil er under 641 px, tablet 641-1100 px.')

const heroMediaBlocks: Block[] = [
  {
    slug: 'heroImage',
    labels: { singular: 'Ét billede', plural: 'Ét billede' },
    fields: [media('image'), hideMedia],
  },
  {
    slug: 'heroSwap',
    labels: { singular: 'Skiftende billeder', plural: 'Skiftende billeder' },
    fields: [
      text('alt', 'Alt-tekst'),
      text('background', 'Baggrundsfarve (fx #c4664e)'),
      { ...number('interval', 'Sekunder pr. billede', 2), admin: { step: 0.1 } } as never,
      imageList('images', 'Billeder'),
      hideMedia,
    ],
  },
  {
    slug: 'heroCollage',
    labels: { singular: 'Collage (3 billeder)', plural: 'Collager' },
    fields: [{ name: 'images', label: 'Billeder', type: 'array', minRows: 3, maxRows: 3, fields: mediaFields() }, hideMedia],
  },
  {
    slug: 'heroPair',
    labels: { singular: 'Billedpar', plural: 'Billedpar' },
    fields: [
      select('align', 'Lodret placering', ['start', 'end'], 'start'),
      number('maxWidth', 'Maks. bredde (px)'),
      {
        name: 'items',
        label: 'Billeder',
        type: 'array',
        fields: [
          media('image'),
          select('shape', 'Form', ['portrait', 'tall', 'circle']),
          number('grow', 'Bredde (flex-grow)', 1),
          number('offsetTop', 'Luft over (px)', 0),
          number('offsetBottom', 'Luft under (px)', 0),
          checkbox('dot', 'Rosa prik bag'),
          checkbox('shadow', 'Skygge'),
        ],
      },
      hideMedia,
    ],
  },
]

/** Forbindelsen mellem Payload-blokkene i toppen og `media.kind` i zod. */
export const heroMediaKinds: Record<string, string> = {
  heroImage: 'image',
  heroSwap: 'swap',
  heroCollage: 'collage',
  heroPair: 'pair',
}

const hero: Block = {
  slug: 'hero',
  labels: { singular: 'Top', plural: 'Toppe' },
  fields: [
    select('variant', 'Variant', ['standard', 'large', 'front'], 'standard'),
    text('eyebrow', 'Lille overskrift over H1'),
    text('heading', 'Overskrift (H1 som standard)'),
    lines('body', 'Brødtekst'),
    links('ctas', 'Knapper'),
    { name: 'stats', label: 'Nøgletal', type: 'array', fields: [text('value', 'Tal'), text('label', 'Tekst')] },
    { name: 'media', label: 'Billede i toppen', type: 'blocks', maxRows: 1, blocks: heroMediaBlocks },
  ],
}

const cards: Block = {
  slug: 'cards',
  labels: { singular: 'Kort', plural: 'Kort' },
  fields: [
    select('variant', 'Variant', ['boxes', 'images'], 'boxes'),
    text('heading', 'Overskrift'),
    lines('body', 'Brødtekst'),
    {
      name: 'cards',
      label: 'Kort',
      type: 'array',
      fields: [text('heading', 'Overskrift'), lines('body', 'Tekst'), link('link', 'Link'), media('image')],
    },
    link('link', 'Link under kortene'),
    {
      name: 'gallery',
      label: 'Billeder',
      type: 'array',
      fields: mediaFields([text('title', 'Overskrift i pille'), textarea('text', 'Tekst'), text('href', 'Link'), text('linkLabel', 'Linktekst')]),
    },
  ],
}

const tiles: Block = {
  slug: 'tiles',
  labels: { singular: 'Billedkort', plural: 'Billedkort' },
  fields: [
    text('heading', 'Overskrift'),
    lines('body', 'Brødtekst'),
    {
      name: 'tiles',
      label: 'Kort',
      type: 'array',
      fields: [
        text('title', 'Overskrift'),
        textarea('text', 'Tekst'),
        text('href', 'Link'),
        text('linkLabel', 'Linktekst'),
        media('image'),
        { name: 'swap', label: 'Skiftende billeder (i stedet for ét billede)', type: 'group', fields: [text('alt', 'Alt-tekst'), imageList('images', 'Billeder')] },
      ],
    },
  ],
}

const band: Block = {
  slug: 'band',
  labels: { singular: 'Bånd / proceslinje', plural: 'Bånd' },
  fields: [
    select('variant', 'Variant', ['standard', 'large'], 'standard'),
    text('heading', 'Overskrift'),
    lines('body', 'Brødtekst'),
    text('lead', 'Indledning til trinene'),
    { name: 'steps', label: 'Trin (proceslinje)', type: 'array', fields: [text('kicker', 'Lille tekst over'), text('title', 'Titel'), textarea('text', 'Tekst')] },
    lines('after', 'Tekst efter trinene'),
    links('links', 'Links'),
    link('cta', 'Knap'),
    link('link', 'Link'),
  ],
}

const categories: Block = {
  slug: 'categories',
  labels: { singular: 'Kategorier (forside)', plural: 'Kategorier' },
  fields: [
    text('heading', 'Overskrift'),
    textarea('text', 'Tekst'),
    {
      name: 'items',
      label: 'Kategorier',
      type: 'array',
      fields: [
        text('title', 'Titel'),
        text('href', 'Link'),
        textarea('text', 'Tekst'),
        links('links', 'Links'),
        text('more', 'Linktekst'),
        media('image'),
        select('ratio', 'Format', ['portrait', 'tall']),
        number('offset', 'Forskydning (px)', 0),
        select('pill', 'Pillens placering', ['top', 'bottom'], 'bottom'),
      ],
    },
    { name: 'audiences', label: 'Genveje', type: 'array', fields: [text('kicker', 'Lille tekst'), text('title', 'Titel'), text('href', 'Link')] },
  ],
}

const logos: Block = {
  slug: 'logos',
  labels: { singular: 'Kundenavne', plural: 'Kundenavne' },
  fields: [text('label', 'Overskrift'), lines('names', 'Navne')],
}

const cases: Block = {
  slug: 'cases',
  labels: { singular: 'Case-mosaik', plural: 'Case-mosaikker' },
  fields: [
    text('heading', 'Overskrift'),
    link('link', 'Link'),
    {
      name: 'items',
      label: 'Cases',
      type: 'array',
      fields: [text('title', 'Titel'), textarea('text', 'Tekst'), text('href', 'Link'), media('image'), select('size', 'Størrelse', ['large', 'small', 'wide'])],
    },
  ],
}

const quote: Block = {
  slug: 'quote',
  labels: { singular: 'Citat', plural: 'Citater' },
  fields: [textarea('text', 'Citat'), text('author', 'Afsender')],
}

const caseBlock: Block = {
  slug: 'case',
  labels: { singular: 'Case-bånd', plural: 'Case-bånd' },
  fields: [
    select('variant', 'Variant', ['strip', 'banner'], 'strip'),
    text('kicker', 'Lille overskrift'),
    text('title', 'Titel'),
    text('href', 'Link'),
    text('linkLabel', 'Linktekst'),
    media('image'),
  ],
}

const caseList: Block = {
  slug: 'caseList',
  labels: { singular: 'Case-gitter', plural: 'Case-gitre' },
  fields: [
    text('heading', 'Overskrift'),
    {
      name: 'items',
      label: 'Cases',
      type: 'array',
      fields: [
        text('customer', 'Kunde'),
        text('result', 'Resultat'),
        { ...textarea('hoverText', 'Tekst ved mouse-over'), admin: { description: 'Kort tekst, der toner frem på billedet (på touch under linjen)' } } as never,
        text('href', 'Link'),
        { name: 'linkLabel', label: 'Linktekst', type: 'text', defaultValue: 'Se casen' },
        media('image'),
      ],
    },
  ],
}

const features: Block = {
  slug: 'features',
  labels: { singular: 'Tekstpunkter', plural: 'Tekstpunkter' },
  fields: [
    text('heading', 'Overskrift'),
    textarea('text', 'Tekst'),
    { name: 'items', label: 'Punkter', type: 'array', fields: [text('title', 'Titel'), textarea('text', 'Tekst'), text('label', 'Lille overskrift'), text('value', 'Værdi')] },
  ],
}

const productGroups: Block = {
  slug: 'productGroups',
  labels: { singular: 'Produktgrupper', plural: 'Produktgrupper' },
  fields: [
    text('heading', 'Overskrift'),
    lines('body', 'Brødtekst'),
    { name: 'items', label: 'Grupper', type: 'array', fields: [text('title', 'Titel'), textarea('text', 'Tekst'), media('image')] },
  ],
}

const products: Block = {
  slug: 'products',
  labels: { singular: 'Produkter', plural: 'Produkter' },
  fields: [
    text('heading', 'Overskrift'),
    textarea('text', 'Tekst'),
    { name: 'items', label: 'Produkter', type: 'array', fields: [media('image'), text('title', 'Titel'), textarea('text', 'Tekst'), text('meta', 'Lille tekst')] },
  ],
}

const split: Block = {
  slug: 'split',
  labels: { singular: 'Delt bånd', plural: 'Delte bånd' },
  fields: [
    text('heading', 'Overskrift'),
    textarea('text', 'Tekst'),
    { name: 'cards', label: 'Kort', type: 'array', fields: [text('title', 'Titel'), textarea('text', 'Tekst')] },
  ],
}

const values: Block = {
  slug: 'values',
  labels: { singular: 'Værdier og proces', plural: 'Værdier og proces' },
  fields: [
    text('heading', 'Overskrift'),
    textarea('text', 'Tekst'),
    text('storyHeading', 'Overskrift, historie'),
    textarea('story', 'Historie'),
    text('processHeading', 'Overskrift, proces'),
    { name: 'steps', label: 'Trin', type: 'array', fields: [text('title', 'Titel'), textarea('text', 'Tekst')] },
  ],
}

const team: Block = {
  slug: 'team',
  labels: { singular: 'Team', plural: 'Teams' },
  fields: [
    text('heading', 'Overskrift'),
    textarea('text', 'Tekst'),
    { name: 'members', label: 'Personer', type: 'array', fields: [media('photo', 'Foto'), text('name', 'Navn'), text('role', 'Rolle'), link('link', 'Link')] },
  ],
}

const staff: Block = {
  slug: 'staff',
  labels: { singular: 'Mød holdet', plural: 'Mød holdet' },
  fields: [
    { ...text('heading', 'Overskrift'), admin: { description: 'Medarbejderne redigeres i Site → Medarbejdere' } } as never,
    textarea('text', 'Tekst'),
  ],
}

const info: Block = {
  slug: 'info',
  labels: { singular: 'Infokort', plural: 'Infokort' },
  fields: [
    {
      name: 'cards',
      label: 'Kort',
      type: 'array',
      fields: [text('heading', 'Overskrift'), textarea('text', 'Tekst'), textarea('extra', 'Ekstra tekst'), link('cta', 'Knap'), links('links', 'Links')],
    },
    { name: 'gallery', label: 'Billeder over kortene (højst 4)', type: 'array', maxRows: 4, fields: mediaFields() },
  ],
}

const carousel: Block = {
  slug: 'carousel',
  labels: { singular: 'Karrusel', plural: 'Karruseller' },
  fields: [
    text('heading', 'Overskrift'),
    lines('body', 'Brødtekst'),
    { name: 'items', label: 'Kort', type: 'array', fields: [text('title', 'Titel'), textarea('text', 'Tekst'), media('image')] },
    link('cta', 'Knap'),
  ],
}

const quoteForm: Block = {
  slug: 'quoteForm',
  labels: { singular: 'Tilbudsformular', plural: 'Tilbudsformularer' },
  fields: [
    text('heading', 'Overskrift (H1 som standard)'),
    textarea('body', 'Tekst'),
    {
      name: 'channels',
      label: 'Kontaktkanaler',
      type: 'array',
      fields: [select('icon', 'Ikon', ['phone', 'mail']), text('label', 'Tekst'), text('value', 'Værdi'), text('href', 'Link')],
    },
    {
      name: 'needs',
      label: 'Valg øverst i formularen',
      type: 'array',
      admin: { description: 'Tom = ingen valg' },
      fields: [text('label', 'Tekst'), checkbox('checked', 'Valgt på forhånd')],
    },
    textarea('note', 'Note under formularen'),
  ],
}

const locations: Block = {
  slug: 'locations',
  labels: { singular: 'Adresser', plural: 'Adresser' },
  fields: [
    { name: 'items', label: 'Adresser', type: 'array', fields: [text('name', 'Navn'), lines('lines', 'Linjer'), text('email', 'Mail')] },
    { name: 'card', label: 'Kort', type: 'group', fields: [text('kicker', 'Lille tekst'), text('title', 'Titel'), text('href', 'Link')] },
  ],
}

const product: Block = {
  slug: 'product',
  labels: { singular: 'Produkt-top', plural: 'Produkt-toppe' },
  fields: [
    text('heading', 'Overskrift (H1 som standard)'),
    textarea('body', 'Tekst'),
    { name: 'gallery', label: 'Billeder', type: 'array', fields: mediaFields([select('shape', 'Form', ['square', 'circle'], 'square')]) },
    { name: 'facts', label: 'Fakta', type: 'array', fields: [text('label', 'Tekst'), text('value', 'Værdi')] },
    text('formHeading', 'Overskrift på formularen'),
  ],
}

const faq: Block = {
  slug: 'faq',
  labels: { singular: 'FAQ', plural: 'FAQ' },
  fields: [
    select('variant', 'Variant', ['standard', 'split'], 'standard'),
    text('heading', 'Overskrift'),
    textarea('intro', 'Intro'),
    link('cta', 'Knap'),
    link('link', 'Link'),
    { ...number('spaceAbove', 'Luft over (px)'), admin: { description: 'Kun hvis den afviger' } } as never,
    { name: 'items', label: 'Spørgsmål', type: 'array', fields: [text('question', 'Spørgsmål'), lines('answer', 'Svar')] },
  ],
}

const next: Block = {
  slug: 'next',
  labels: { singular: 'Hvor vil du hen nu?', plural: 'Hvor vil du hen nu?' },
  fields: [
    select('variant', 'Variant', ['standard', 'large'], 'standard'),
    { name: 'kicker', label: 'Overskrift', type: 'text', defaultValue: 'Hvor vil du hen nu?' },
    {
      name: 'items',
      label: 'Kort',
      type: 'array',
      fields: [text('title', 'Titel'), text('text', 'Tekst'), text('href', 'Link'), checkbox('primary', 'Rødt (primært) kort')],
    },
  ],
}

/** De 24 sektionstyper i samme rækkefølge som i zod-skemaet. Alle får boksen "Visning" nederst. */
export const pageBlocks: Block[] = [
  hero, cards, tiles, band, categories, logos, cases, quote, caseBlock, caseList, features, productGroups, products,
  split, values, team, staff, info, quoteForm, locations, product, faq, next, carousel,
].map((b) => ({ ...b, fields: [...b.fields, visning(b.slug)] }))

/** Sektionernes navne i admin (til fejlbeskeder), fx { hero: 'Top' }. */
export const blockNames: Record<string, string> = Object.fromEntries(
  pageBlocks.map((b) => [b.slug, typeof b.labels?.singular === 'string' ? b.labels.singular : b.slug]),
)

