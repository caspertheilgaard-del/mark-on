import type { Block, Field } from 'payload'
import {
  checkbox,
  imageList,
  lines,
  link,
  links,
  media,
  mediaFields,
  number,
  richHeading,
  richLines,
  select,
  text,
  textarea,
} from '../fields/helpers'
import { formateret, hrefField } from '../fields/links'
import { hideOnField, medVisning } from '../fields/visning'

/*
 * Én blok pr. sektionstype i src/content.config.ts (Astro). Blokkens slug er sektionens `type`,
 * og felterne har de samme navne. Ændres et felt her, skal zod-skemaet og komponenten i
 * src/components/blocks/ følge med.
 */

/*
 * Valg fra samlingerne (Cases, FAQ, Medarbejdere, Tags, Genbrugelige sektioner). Astro-loaderen
 * (src/lib/payload-loader.ts) folder valgene ud til de felter, sektionen ellers har skrevet direkte,
 * så komponenterne får samme form som før. Felter, websitet kræver, kræves ikke, når valget er udfyldt
 * (`custom.valgfriHvis`, se fields/paakraevet.ts).
 */
const valgt = (name: string) => ({ blockData }: { blockData?: Record<string, unknown> }) => {
  const v = blockData?.[name]
  return Array.isArray(v) ? v.length > 0 : v != null && v !== ''
}

/** Gør et felt valgfrit, når `name` er udfyldt i samme sektion. */
const unless = <F extends Field>(field: F, name: string, note?: string): F =>
  ({
    ...field,
    custom: { ...((field as { custom?: object }).custom ?? {}), valgfriHvis: valgt(name) },
    ...(note ? { admin: { ...((field as { admin?: object }).admin ?? {}), description: note } } : {}),
  }) as F

const relation = (name: string, label: string, relationTo: string, description: string, hasMany = true): Field =>
  ({ name, label, type: 'relationship', relationTo, hasMany, ...(hasMany ? { admin: { isSortable: true, description } } : { admin: { description } }) }) as Field

// Produktlister: fyldes automatisk med produktsider med et tag.
const tagFields = (what: string): Field[] => [
  {
    name: 'tag',
    label: 'Vis produktsider med tagget',
    type: 'relationship',
    relationTo: 'tags',
    admin: {
      description: `Valgfrit. ${what} fyldes med de udgivne sider, der har tagget (feltet "Tags" i højre side af siden), sorteret efter titel (A-Å). Kort skrevet herunder står først. Titel, billede og tekst hentes fra siden: overskriften og det første billede i Produkt-toppen (ellers Toppen) og sidens SEO-beskrivelse.`,
    },
  },
  { name: 'maxAntal', label: 'Højst antal produktsider', type: 'number', min: 1, admin: { description: 'Kun når der er valgt et tag. Tom = 6.' } },
]

// Toppens billede: én af fem slags (hedder `media.kind` i zod). Kan skjules på mobil/tablet (hele billedområdet).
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
  {
    slug: 'heroVideo',
    labels: { singular: 'Video (uden lyd)', plural: 'Videoer' },
    fields: [
      {
        name: 'video',
        label: 'Video',
        type: 'upload',
        relationTo: 'filer',
        filterOptions: { mimeType: { contains: 'video' } },
        admin: {
          description:
            'En kort video (mp4 eller webm) fra Filer. Den kører automatisk uden lyd og i ring. Hold den lille (helst under 5 MB). Besøgende, der har slået animationer fra, ser kun stillbilledet.',
        },
      },
      media('poster', 'Stillbillede', []),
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
  heroVideo: 'video',
}

const hero: Block = {
  slug: 'hero',
  labels: { singular: 'Top', plural: 'Toppe' },
  fields: [
    select('variant', 'Variant', ['standard', 'large', 'front'], 'standard'),
    text('eyebrow', 'Lille overskrift over H1'),
    richHeading('heading', 'Overskrift (H1 som standard)'),
    richLines('body', 'Brødtekst'),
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
    richHeading('heading', 'Overskrift'),
    richLines('body', 'Brødtekst'),
    {
      name: 'cards',
      label: 'Kort',
      type: 'array',
      fields: [text('heading', 'Overskrift'), richLines('body', 'Tekst'), link('link', 'Link'), media('image')],
    },
    link('link', 'Link under kortene'),
    {
      name: 'gallery',
      label: 'Billeder',
      type: 'array',
      fields: mediaFields([text('title', 'Overskrift i pille'), textarea('text', 'Tekst'), hrefField('href', 'Link'), text('linkLabel', 'Linktekst')]),
    },
  ],
}

const tiles: Block = {
  slug: 'tiles',
  labels: { singular: 'Billedkort', plural: 'Billedkort' },
  fields: [
    richHeading('heading', 'Overskrift'),
    richLines('body', 'Brødtekst'),
    {
      name: 'tiles',
      label: 'Kort',
      type: 'array',
      fields: [
        text('title', 'Overskrift'),
        textarea('text', 'Tekst'),
        hrefField('href', 'Link'),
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
    richHeading('heading', 'Overskrift'),
    richLines('body', 'Brødtekst'),
    text('lead', 'Indledning til trinene'),
    { name: 'steps', label: 'Trin (proceslinje)', type: 'array', fields: [text('kicker', 'Lille tekst over'), text('title', 'Titel'), textarea('text', 'Tekst')] },
    richLines('after', 'Tekst efter trinene'),
    links('links', 'Links'),
    link('cta', 'Knap'),
    link('link', 'Link'),
  ],
}

const categories: Block = {
  slug: 'categories',
  labels: { singular: 'Kategorier (forside)', plural: 'Kategorier' },
  fields: [
    richHeading('heading', 'Overskrift'),
    textarea('text', 'Tekst'),
    {
      name: 'items',
      label: 'Kategorier',
      type: 'array',
      fields: [
        text('title', 'Titel'),
        hrefField('href', 'Link'),
        textarea('text', 'Tekst'),
        links('links', 'Links'),
        text('more', 'Linktekst'),
        media('image'),
        select('ratio', 'Format', ['portrait', 'tall']),
        number('offset', 'Forskydning (px)', 0),
        select('pill', 'Pillens placering', ['top', 'bottom'], 'bottom'),
      ],
    },
    { name: 'audiences', label: 'Genveje', type: 'array', fields: [text('kicker', 'Lille tekst'), text('title', 'Titel'), hrefField('href', 'Link')] },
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
    richHeading('heading', 'Overskrift'),
    link('link', 'Link'),
    relation(
      'fraSamling',
      'Cases fra samlingen',
      'cases',
      'Vælg cases fra Indhold → Cases. De vises først, og derefter cases skrevet herunder. Cases fra samlingen får størrelse efter rækkefølgen: 1. stor, 2. og 3. små, 4. bred.',
    ),
    unless({
      name: 'items',
      label: 'Cases',
      type: 'array',
      fields: [text('title', 'Titel'), textarea('text', 'Tekst'), hrefField('href', 'Link'), media('image'), select('size', 'Størrelse', ['large', 'small', 'wide'])],
    } as Field, 'fraSamling', 'Skrevet direkte. Vises efter cases fra samlingen.'),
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
    relation(
      'fraSamling',
      'Case fra samlingen',
      'cases',
      'Vælg en case fra Indhold → Cases. Så hentes titel (casens titel eller kunde), link, linktekst og billede derfra, og felterne herunder bruges ikke.',
      false,
    ),
    unless(text('title', 'Titel'), 'fraSamling'),
    unless(hrefField('href', 'Link'), 'fraSamling'),
    unless(text('linkLabel', 'Linktekst'), 'fraSamling'),
    unless(media('image'), 'fraSamling'),
  ],
}

const caseList: Block = {
  slug: 'caseList',
  labels: { singular: 'Case-gitter', plural: 'Case-gitre' },
  fields: [
    richHeading('heading', 'Overskrift'),
    relation('fraSamling', 'Cases fra samlingen', 'cases', 'Vælg cases fra Indhold → Cases. De vises først, og derefter cases skrevet herunder.'),
    unless({
      name: 'items',
      label: 'Cases',
      type: 'array',
      fields: [
        text('customer', 'Kunde'),
        text('result', 'Resultat'),
        { ...textarea('hoverText', 'Tekst ved mouse-over'), admin: { description: 'Kort tekst, der toner frem på billedet (på touch under linjen)' } } as never,
        hrefField('href', 'Link'),
        { name: 'linkLabel', label: 'Linktekst', type: 'text', defaultValue: 'Se casen' },
        media('image'),
      ],
    } as Field, 'fraSamling', 'Skrevet direkte. Vises efter cases fra samlingen.'),
  ],
}

const features: Block = {
  slug: 'features',
  labels: { singular: 'Tekstpunkter', plural: 'Tekstpunkter' },
  fields: [
    richHeading('heading', 'Overskrift'),
    textarea('text', 'Tekst'),
    { name: 'items', label: 'Punkter', type: 'array', fields: [text('title', 'Titel'), textarea('text', 'Tekst'), text('label', 'Lille overskrift'), text('value', 'Værdi')] },
  ],
}

const productGroups: Block = {
  slug: 'productGroups',
  labels: { singular: 'Produktgrupper', plural: 'Produktgrupper' },
  fields: [
    richHeading('heading', 'Overskrift'),
    richLines('body', 'Brødtekst'),
    { name: 'items', label: 'Grupper', type: 'array', fields: [text('title', 'Titel'), textarea('text', 'Tekst'), media('image')] },
  ],
}

const products: Block = {
  slug: 'products',
  labels: { singular: 'Produkter', plural: 'Produkter' },
  fields: [
    richHeading('heading', 'Overskrift'),
    textarea('text', 'Tekst'),
    ...tagFields('Listen'),
    unless(
      {
        name: 'items',
        label: 'Produkter',
        type: 'array',
        fields: [media('image'), text('title', 'Titel'), textarea('text', 'Tekst'), text('meta', 'Lille tekst'), hrefField('href', 'Link'), text('linkLabel', 'Linktekst')],
      } as Field,
      'tag',
    ),
  ],
}

const split: Block = {
  slug: 'split',
  labels: { singular: 'Delt bånd', plural: 'Delte bånd' },
  fields: [
    richHeading('heading', 'Overskrift'),
    textarea('text', 'Tekst'),
    { name: 'cards', label: 'Kort', type: 'array', fields: [text('title', 'Titel'), textarea('text', 'Tekst')] },
  ],
}

const values: Block = {
  slug: 'values',
  labels: { singular: 'Værdier og proces', plural: 'Værdier og proces' },
  fields: [
    richHeading('heading', 'Overskrift'),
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
    richHeading('heading', 'Overskrift'),
    textarea('text', 'Tekst'),
    relation(
      'fraMedarbejdere',
      'Personer fra Medarbejdere',
      'medarbejdere',
      'Vælg personer fra Indhold → Medarbejdere. De står først, før personer skrevet herunder. Linket er personens mail (ellers telefon).',
    ),
    unless(
      { name: 'members', label: 'Personer', type: 'array', fields: [media('photo', 'Foto'), text('name', 'Navn'), text('role', 'Rolle'), link('link', 'Link')] } as Field,
      'fraMedarbejdere',
    ),
  ],
}

const staff: Block = {
  slug: 'staff',
  labels: { singular: 'Mød holdet', plural: 'Mød holdet' },
  fields: [
    richHeading('heading', 'Overskrift', 'Personerne redigeres i Indhold → Medarbejdere, grupperne i Site → Medarbejdere.'),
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
    richHeading('heading', 'Overskrift'),
    richLines('body', 'Brødtekst'),
    ...tagFields('Karrusellen'),
    unless(
      { name: 'items', label: 'Kort', type: 'array', fields: [text('title', 'Titel'), textarea('text', 'Tekst'), media('image'), hrefField('href', 'Link'), text('linkLabel', 'Linktekst')] } as Field,
      'tag',
    ),
    link('cta', 'Knap'),
  ],
}

const quoteForm: Block = {
  slug: 'quoteForm',
  labels: { singular: 'Tilbudsformular', plural: 'Tilbudsformularer' },
  fields: [
    richHeading('heading', 'Overskrift (H1 som standard)'),
    textarea('body', 'Tekst'),
    {
      name: 'channels',
      label: 'Kontaktkanaler',
      type: 'array',
      fields: [select('icon', 'Ikon', ['phone', 'mail']), text('label', 'Tekst'), text('value', 'Værdi'), hrefField('href', 'Link')],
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
    { name: 'card', label: 'Kort', type: 'group', fields: [text('kicker', 'Lille tekst'), text('title', 'Titel'), hrefField('href', 'Link')] },
  ],
}

// Felter, der kun vises (og kun bruges af websitet) i den klassiske variant af Produkt-toppen.
const kunKlassisk = (_: unknown, sibling: { variant?: string }) => sibling?.variant === 'klassisk' || sibling?.variant === 'detaljer'
const klassiskFelter: Field[] = [
  { name: 'kicker', label: 'Lille linje over overskriften', type: 'text', admin: { condition: kunKlassisk, description: 'Fx "Krus · Varenr. [VARENR]".' } },
  {
    name: 'colors',
    label: 'Farver',
    type: 'array',
    labels: { singular: 'Farve', plural: 'Farver' },
    admin: { condition: kunKlassisk, description: 'Vises som runde farveprøver, som kunden kan vælge i formularen.' },
    fields: [
      text('name', 'Navn'),
      {
        name: 'hex',
        label: 'Farvekode',
        type: 'text',
        admin: { description: 'Fx #2F3A45.' },
        validate: (v: unknown) => (v == null || v === '' || /^#[0-9a-fA-F]{6}$/.test(String(v)) ? true : 'Skriv farvekoden som # og seks tegn, fx #2F3A45.'),
      } as Field,
    ],
  },
  { name: 'methodsLabel', label: 'Overskrift på valgene', type: 'text', admin: { condition: kunKlassisk, description: 'Fx "Pakning" eller "Logo". Tom = "Logo".' } },
  {
    name: 'methods',
    label: 'Valg',
    type: 'array',
    labels: { singular: 'Valg', plural: 'Valg' },
    admin: { condition: kunKlassisk, description: 'Fx "6 stk." og "12 stk." eller Gravering og Tryk. Kunden kan vælge ét i formularen.' },
    fields: [text('label', 'Tekst')],
  },
  {
    name: 'points',
    label: 'Korte punkter',
    type: 'array',
    labels: { singular: 'Punkt', plural: 'Punkter' },
    admin: { condition: kunKlassisk, description: 'Tre-fire korte linjer under formularen, fx "I ser et design, før vi går i gang".' },
    fields: [text('text', 'Tekst')],
  },
  (() => {
    const f = richHeading('detailsHeading', 'Overskrift over specifikationer og detaljer', 'Fx "Det skal I **vide**".') as Field & { admin?: object }
    return { ...f, admin: { ...(f.admin ?? {}), condition: kunKlassisk } } as Field
  })(),
  {
    name: 'specs',
    label: 'Specifikationer',
    type: 'array',
    labels: { singular: 'Specifikation', plural: 'Specifikationer' },
    admin: { condition: kunKlassisk, description: 'Vises som en tabel under fanen Specifikationer, fx Materiale, Rumfang, Mål.' },
    fields: [text('label', 'Navn'), text('value', 'Værdi')],
  },
  {
    name: 'details',
    label: 'Detaljer',
    type: 'array',
    labels: { singular: 'Afsnit', plural: 'Afsnit' },
    admin: { condition: kunKlassisk, description: 'Fold-ud-afsnit under billederne, fx Beskrivelse, Logo og tryk, Levering.' },
    fields: [text('title', 'Titel'), richLines('body', 'Tekst')],
  },
]

const product: Block = {
  slug: 'product',
  labels: { singular: 'Produkt-top', plural: 'Produkt-toppe' },
  fields: [
    richHeading('heading', 'Overskrift (H1 som standard)'),
    textarea('body', 'Tekst'),
    { name: 'gallery', label: 'Billeder', type: 'array', fields: mediaFields([select('shape', 'Form', ['square', 'circle'], 'square')]) },
    { name: 'facts', label: 'Fakta', type: 'array', fields: [text('label', 'Tekst'), text('value', 'Værdi')] },
    text('formHeading', 'Overskrift på formularen'),
    {
      ...select('variant', 'Variant', ['standard', 'klassisk', 'detaljer'], 'standard'),
      admin: {
        description:
          'Klassisk: stort billede med miniaturer, nøgletal, farver, valg, specifikationer og detaljer, som en webshop, men uden pris og kurv: formularen sender en forespørgsel. Detaljer: kun specifikationer, fold-ud-afsnit og formularen, til en side med sin egen top (fx Toppen). Overskriften bruges så kun som produktnavn i formularen og i produktlister, ikke som H1.',
      },
    } as Field,
    ...klassiskFelter,
  ],
}

const faq: Block = {
  slug: 'faq',
  labels: { singular: 'FAQ', plural: 'FAQ' },
  fields: [
    select('variant', 'Variant', ['standard', 'split'], 'standard'),
    richHeading('heading', 'Overskrift'),
    textarea('intro', 'Intro'),
    link('cta', 'Knap'),
    link('link', 'Link'),
    { ...number('spaceAbove', 'Luft over (px)'), admin: { description: 'Kun hvis den afviger' } } as never,
    unless(
      { name: 'items', label: 'Egne spørgsmål', type: 'array', fields: [text('question', 'Spørgsmål'), richLines('answer', 'Svar')] } as Field,
      'fraBibliotek',
    ),
    relation(
      'fraBibliotek',
      'Spørgsmål fra biblioteket',
      'faq-spoergsmaal',
      'Vælg spørgsmål fra Indhold → FAQ. De vises efter de egne spørgsmål ovenfor, i den rækkefølge, de står her. Rettes et spørgsmål i biblioteket, følger alle sider med.',
    ),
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
      fields: [text('title', 'Titel'), text('text', 'Tekst'), hrefField('href', 'Link'), checkbox('primary', 'Rødt (primært) kort')],
    },
  ],
}

// Længere tekst, fx juridiske sider: én venstrestillet kolonne (max ca. 720 px).
const tekst: Block = {
  slug: 'text',
  labels: { singular: 'Tekst', plural: 'Tekster' },
  fields: [
    richHeading('heading', 'Overskrift', 'Valgfri.'),
    {
      name: 'items',
      label: 'Afsnit',
      type: 'array',
      labels: { singular: 'Afsnit', plural: 'Afsnit' },
      admin: { description: 'Brødtekst, mellemoverskrifter og punktlister i den rækkefølge, de skal stå.' },
      fields: [
        {
          name: 'kind',
          label: 'Slags',
          type: 'select',
          defaultValue: 'text',
          options: [
            { label: 'Brødtekst', value: 'text' },
            { label: 'Mellemoverskrift', value: 'subheading' },
            { label: 'Punktliste', value: 'list' },
          ],
        },
        formateret({
          name: 'text',
          label: 'Tekst',
          type: 'textarea',
          admin: { condition: (_: unknown, sibling: { kind?: string }) => sibling?.kind !== 'list' },
        }),
        {
          ...richLines('points', 'Punkter'),
          labels: { singular: 'Punkt', plural: 'Punkter' },
          admin: { condition: (_: unknown, sibling: { kind?: string }) => sibling?.kind === 'list' },
        } as never,
      ],
    },
  ],
}

/**
 * Lille billede af sektionen i "Tilføj sektion" (cms/public/blokke/<type>.webp). Billederne laves med
 * `npm run blokbilleder` ud fra det byggede website (scripts/blok-billeder.mjs).
 */
const forhaandsbillede = (b: Block): Pick<Block, 'imageURL' | 'imageAltText'> => ({
  imageURL: `/blokke/${b.slug}.webp`,
  imageAltText: `Eksempel på sektionen ${typeof b.labels?.singular === 'string' ? b.labels.singular : b.slug}`,
})

/** De 25 sektionstyper i samme rækkefølge som i zod-skemaet. Overskriftsniveauet står ved overskriften, og alle får boksen "Visning" nederst. */
export const sectionBlocks: Block[] = [
  hero, cards, tiles, band, categories, logos, cases, quote, caseBlock, caseList, features, productGroups, products,
  split, values, team, staff, info, quoteForm, locations, product, faq, next, carousel, tekst,
].map((b) => ({ ...b, ...forhaandsbillede(b), fields: medVisning(b) }))

/** "Genbrugelig sektion": en sektion fra samlingen Genbrugelige sektioner. Loaderen sætter dens indhold ind her. */
export const genbrugelig: Block = {
  slug: 'genbrugelig',
  labels: { singular: 'Genbrugelig sektion', plural: 'Genbrugelige sektioner' },
  imageURL: '/blokke/genbrugelig.webp',
  imageAltText: 'Genbrugelig sektion fra Indhold → Genbrugelige sektioner',
  fields: [
    {
      name: 'sektion',
      label: 'Sektion',
      type: 'relationship',
      relationTo: 'genbrugelige-sektioner',
      required: true,
      admin: {
        description:
          'Vælg en sektion fra Indhold → Genbrugelige sektioner. Den vises her, som den står der. Ret den der, så følger alle sider, der bruger den, med.',
      },
    },
  ],
}

/** Sektionerne på en side: de 24 typer og "Genbrugelig sektion". */
export const pageBlocks: Block[] = [...sectionBlocks, genbrugelig]

/** Sektionernes navne i admin (til fejlbeskeder), fx { hero: 'Top' }. */
export const blockNames: Record<string, string> = Object.fromEntries(
  pageBlocks.map((b) => [b.slug, typeof b.labels?.singular === 'string' ? b.labels.singular : b.slug]),
)

