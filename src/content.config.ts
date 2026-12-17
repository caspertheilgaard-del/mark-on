import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { payloadLoader } from './lib/payload-loader';

/*
 * Hver side er en JSON-fil i src/content/sider/ med en liste af sektioner ("blocks").
 * Hver sektionstype har sin egen komponent i src/components/blocks/.
 * Overskrifter kan markere nøgleord med **fed** (vises i Bold 700).
 * Pladsholdere som [ANTAL] og [BILLEDE: ...] bevares synligt, til MarkOn udfylder dem.
 *
 * Indholdet redigeres i Payload CMS (mappen cms/). Med PAYLOAD_URL sat henter payloadLoader
 * siderne og Site derfra ved build; uden PAYLOAD_URL bruges JSON-filerne. Skemaet herunder
 * tjekker indholdet i begge tilfælde, og felterne skal svare til blokkene i cms/src/blocks/.
 */

/*
 * Links: en sti på websitet (/), #, http(s), mailto: eller tel: (eller tom). Aldrig fx javascript:, så websitet
 * aldrig udskriver farlige links, heller ikke hvis CMS'et skulle sende et. Samme regel i cms/src/fields/links.ts.
 */
const href = z.string().regex(/^$|^(\/|#|https?:\/\/|mailto:|tel:)/i, 'Linket skal starte med /, #, https://, http://, mailto: eller tel:');

const link = z.object({ label: z.string(), href });

const sider = defineCollection({
  loader: payloadLoader('sider', './src/content/sider'),
  schema: ({ image }) => {
    // Et billede, eller en synlig pladsholder til MarkOn har leveret billedet.
    // Fælles for alle sektioner: overskriftsniveau (udseendet ændres ikke) og "skjul på mobil/tablet".
    const level = z.enum(['h1', 'h2', 'h3', 'h4', 'h5', 'h6']);
    const hideOn = z.array(z.enum(['mobile', 'tablet'])).default([]);
    const common = {
      headingLevel: level.optional().describe('Niveau for sektionens overskrift'),
      subheadingLevel: level.optional().describe('Niveau for overskrifterne i kort, punkter og FAQ'),
      hideOn,
    };

    const media = z.object({
      hideOn,
      src: image().optional(),
      alt: z.string(),
      placeholder: z.string().optional(),
      background: z.enum(['sand', 'white']).default('sand'),
      position: z.string().optional(),
    });

    const hero = z.object({
      type: z.literal('hero'), ...common,
      variant: z.enum(['standard', 'large', 'front']).default('standard'),
      eyebrow: z.string().optional(),
      heading: z.string(),
      body: z.array(z.string()).default([]),
      ctas: z.array(link).default([]),
      stats: z.array(z.object({ value: z.string(), label: z.string() })).optional(),
      media: z
        .discriminatedUnion('kind', [
          z.object({ kind: z.literal('image'), hideOn, image: media }),
          z.object({
            kind: z.literal('swap'),
            hideOn,
            alt: z.string(),
            background: z.string(),
            interval: z.number().default(2).describe('Sekunder pr. billede'),
            images: z.array(image()),
          }),
          z.object({ kind: z.literal('collage'), hideOn, images: z.array(media).length(3) }),
          // Video uden lyd (mp4/webm) med et stillbillede, der vises før videoen og ved prefers-reduced-motion.
          z.object({ kind: z.literal('video'), hideOn, video: z.string().describe('Videofilens adresse, fx /filer/film.mp4'), poster: media }),
          z.object({
            kind: z.literal('pair'),
            hideOn,
            align: z.enum(['start', 'end']).default('start'),
            maxWidth: z.number().optional(),
            items: z.array(
              z.object({
                image: media,
                shape: z.enum(['portrait', 'tall', 'circle']),
                grow: z.number().default(1),
                offsetTop: z.number().default(0),
                offsetBottom: z.number().default(0),
                dot: z.boolean().default(false),
                shadow: z.boolean().default(false),
              }),
            ),
          }),
        ])
        .optional(),
    });

    const cards = z.object({
      type: z.literal('cards'), ...common,
      // boxes: hvide tekstkort i to kolonner. images: billedkort (4:5, overskrift i pille, tekst under), 3 på række ned til 760 px (aldrig 2+1).
      variant: z.enum(['boxes', 'images']).default('boxes'),
      heading: z.string(),
      body: z.array(z.string()).default([]),
      cards: z.array(z.object({ heading: z.string(), body: z.array(z.string()), link: link.optional(), image: media.optional() })).default([]),
      link: link.optional().describe('Link under kortene (variant images) eller under teksten, når afsnittet ikke har kort'),
      // Et billede i galleriet kan have overskrift i pille, tekst og link (som billedkort, der leder videre).
      gallery: z.array(media.extend({ title: z.string().optional(), text: z.string().optional(), href: href.optional(), linkLabel: z.string().optional() })).default([]),
    });

    const tiles = z.object({
      type: z.literal('tiles'), ...common,
      heading: z.string(),
      body: z.array(z.string()).default([]),
      tiles: z.array(
        z.object({
          title: z.string(),
          text: z.string().optional(),
          href: href.optional(),
          linkLabel: z.string().optional(),
          image: media.optional(),
          swap: z.object({ alt: z.string(), images: z.array(image()) }).optional(),
        }),
      ),
    });

    const band = z.object({
      type: z.literal('band'), ...common,
      variant: z.enum(['standard', 'large']).default('standard'),
      heading: z.string(),
      body: z.array(z.string()).default([]),
      lead: z.string().optional(),
      steps: z.array(z.object({ kicker: z.string().optional(), title: z.string(), text: z.string() })).optional(),
      after: z.array(z.string()).default([]),
      links: z.array(link).default([]),
      cta: link.optional(),
      link: link.optional(),
    });

    const categories = z.object({
      type: z.literal('categories'), ...common,
      heading: z.string(),
      text: z.string(),
      items: z.array(
        z.object({
          title: z.string(),
          href: href,
          text: z.string(),
          links: z.array(link),
          more: z.string(),
          image: media,
          ratio: z.enum(['portrait', 'tall']),
          offset: z.number().default(0),
          pill: z.enum(['top', 'bottom']).default('bottom'),
        }),
      ),
      audiences: z.array(z.object({ kicker: z.string(), title: z.string(), href: href })).default([]),
    });

    const logos = z.object({ type: z.literal('logos'), ...common, label: z.string(), names: z.array(z.string()) });

    const cases = z.object({
      type: z.literal('cases'), ...common,
      heading: z.string(),
      link: link,
      items: z.array(
        z.object({ title: z.string(), text: z.string(), href: href, image: media, size: z.enum(['large', 'small', 'wide']) }),
      ),
    });

    const quote = z.object({ type: z.literal('quote'), ...common, text: z.string(), author: z.string() });

    const caseBlock = z.object({
      type: z.literal('case'), ...common,
      variant: z.enum(['strip', 'banner']).default('strip'),
      kicker: z.string(),
      title: z.string(),
      href: href,
      linkLabel: z.string(),
      image: media,
    });

    // Cases i et gitter: ét billede (4:5) og én linje pr. kunde (kunde, resultat og evt. "Se casen").
    const caseList = z.object({
      type: z.literal('caseList'), ...common,
      heading: z.string().optional(),
      items: z.array(
        z.object({
          customer: z.string(),
          result: z.string().optional(),
          hoverText: z.string().optional().describe('Kort tekst, der toner frem på billedet ved mouse-over (på touch under linjen)'),
          href: href.optional(),
          linkLabel: z.string().default('Se casen'),
          image: media,
        }),
      ),
    });

    const features = z.object({
      type: z.literal('features'), ...common,
      heading: z.string(),
      text: z.string().optional(),
      // Tekstpunkter: ingen billeder (én sektion med billedkort pr. side)
      items: z.array(z.object({ title: z.string(), text: z.string(), label: z.string().optional(), value: z.string().optional() })),
    });

    const productGroups = z.object({
      type: z.literal('productGroups'), ...common,
      heading: z.string(),
      body: z.array(z.string()).default([]),
      items: z.array(z.object({ title: z.string(), text: z.string(), image: media })),
    });

    const products = z.object({
      type: z.literal('products'), ...common,
      heading: z.string(),
      text: z.string(),
      // Kan fyldes automatisk med produktsider med et tag (se payload-loader.ts); de har link og evt. ingen meta.
      items: z.array(
        z.object({ image: media, title: z.string(), text: z.string(), meta: z.string().optional(), href: href.optional(), linkLabel: z.string().optional() }),
      ),
    });

    const split = z.object({
      type: z.literal('split'), ...common,
      heading: z.string(),
      text: z.string(),
      cards: z.array(z.object({ title: z.string(), text: z.string() })),
    });

    const values = z.object({
      type: z.literal('values'), ...common,
      heading: z.string(),
      text: z.string(),
      storyHeading: z.string(),
      story: z.string(),
      processHeading: z.string(),
      steps: z.array(z.object({ title: z.string(), text: z.string() })),
    });

    const team = z.object({
      type: z.literal('team'), ...common,
      heading: z.string(),
      text: z.string(),
      members: z.array(z.object({ photo: media, name: z.string(), role: z.string(), link: link })),
    });

    const staff = z.object({
      type: z.literal('staff'), ...common,
      heading: z.string(),
      text: z.string().optional(),
    });

    const info = z.object({
      type: z.literal('info'), ...common,
      cards: z.array(
        z.object({
          heading: z.string(),
          text: z.string(),
          extra: z.string().optional(),
          cta: link.optional(),
          links: z.array(link).default([]),
        }),
      ),
      // Billeder over kortene: op til fire små billeder (4:5) på én række; klik viser billedet større, højst i dets egen størrelse.
      gallery: z.array(media).max(4).default([]),
    });

    // Karrusel med eksempler på pakker (Messer og events): hvide kort, man selv bladrer igennem.
    // Karrusel med billedkort (4:5, overskrift i pille, tekst under). Pilene sidder ude i siderne, midt på billederne.
    const carousel = z.object({
      type: z.literal('carousel'), ...common,
      heading: z.string(),
      body: z.array(z.string()).default([]),
      // href: link under teksten (fx til en produktside, når karrusellen viser produktsider med et tag).
      items: z.array(z.object({ title: z.string(), text: z.string(), image: media, href: href.optional(), linkLabel: z.string().optional() })),
      cta: link.optional(),
    });

    const quoteForm = z.object({
      type: z.literal('quoteForm'), ...common,
      heading: z.string(),
      body: z.string(),
      channels: z.array(z.object({ icon: z.enum(['phone', 'mail']), label: z.string(), value: z.string(), href: href })).default([]),
      needs: z.array(z.object({ label: z.string(), checked: z.boolean().default(false) })).default([]).describe('Valg øverst i formularen; tom = ingen valg'),
      note: z.string().optional(),
    });

    const locations = z.object({
      type: z.literal('locations'), ...common,
      items: z.array(z.object({ name: z.string(), lines: z.array(z.string()), email: z.string().optional() })),
      card: z.object({ kicker: z.string(), title: z.string(), href: href }),
    });

    const product = z.object({
      type: z.literal('product'), ...common,
      heading: z.string(),
      // Tom i varianten Detaljer (siden har sin egen top).
      body: z.string().default(''),
      gallery: z.array(media.extend({ shape: z.enum(['square', 'circle']).default('square') })).default([]),
      facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      formHeading: z.string(),
      // Klassisk produktside: galleri med miniaturer, farver, valg (fx pakning eller logometode) og detaljer. Ingen pris.
      // Detaljer: kun specifikationer, fold-ud-afsnit og formularen (siden har sin egen top, fx Toppen).
      variant: z.enum(['standard', 'klassisk', 'detaljer']).default('standard'),
      kicker: z.string().optional(),
      colors: z.array(z.object({ name: z.string(), hex: z.string().regex(/^#[0-9a-fA-F]{6}$/) })).default([]),
      methodsLabel: z.string().optional(),
      methods: z.array(z.object({ label: z.string() })).default([]),
      points: z.array(z.object({ text: z.string() })).default([]),
      detailsHeading: z.string().optional(),
      specs: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      details: z.array(z.object({ title: z.string(), body: z.array(z.string()) })).default([]),
    });

    const faq = z.object({
      type: z.literal('faq'), ...common,
      variant: z.enum(['standard', 'split']).default('standard'),
      heading: z.string(),
      intro: z.string().optional(),
      cta: link.optional(),
      link: link.optional(),
      spaceAbove: z.number().optional().describe('Luft over sektionen i px, hvis den afviger'),
      items: z.array(z.object({ question: z.string(), answer: z.array(z.string()) })),
    });

    const next = z.object({
      type: z.literal('next'), ...common,
      variant: z.enum(['standard', 'large']).default('standard'),
      kicker: z.string().default('Hvor vil du hen nu?'),
      items: z.array(z.object({ title: z.string(), text: z.string(), href: href, primary: z.boolean().default(false) })),
    });

    // Længere tekst (fx juridiske sider): overskrift og afsnit, der er brødtekst, mellemoverskrift eller punktliste.
    const text = z.object({
      type: z.literal('text'), ...common,
      heading: z.string().optional(),
      items: z
        .array(
          z.object({
            kind: z.enum(['text', 'subheading', 'list']).default('text'),
            text: z.string().optional(),
            points: z.array(z.string()).default([]),
          }),
        )
        .default([]),
    });

    return z.object({
      url: z.string().describe('Sidens adresse, fx /firmajulegaver/'),
      seo: z.object({
        title: z.string(),
        description: z.string(),
        // Deling (Open Graph): billede helst 1200×630. Uden billede bruges toppens billede eller Site-standarden.
        ogImage: image().optional(),
        ogTitle: z.string().optional(),
        ogDescription: z.string().optional(),
        canonical: z.string().optional().describe('Kun hvis siden skal pege på en anden adresse'),
        noindex: z.boolean().default(false).describe('Skjul siden for søgemaskiner og sitemap'),
        // "Kort fortalt": 2-3 sætninger, som AI-søgning kan citere (llms.txt og JSON-LD). Vises ikke på siden.
        summary: z.string().optional().describe('Kort fortalt'),
      }),
      kampagne: z.boolean().default(false).describe('Kampagneside: vises ikke i sitemap, llms.txt og søgemaskiner'),
      menu: z.string().optional().describe('Hovedmenupunkt der markeres som aktivt'),
      scale: z.enum(['standard', 'large']).default('standard').describe('Typografi: standard (44 px h2) eller large (48 px h2)'),
      breadcrumbs: z.array(z.object({ label: z.string(), href: href.optional() })).optional(),
      blocks: z.array(
        z.discriminatedUnion('type', [
          hero, cards, tiles, band, categories, logos, cases, quote, caseBlock, caseList, features, productGroups, products,
          split, values, team, staff, info, quoteForm, locations, product, faq, next,
          carousel, text,
        ]),
      ),
    });
  },
});

const site = defineCollection({
  loader: payloadLoader('site', './src/content/site'),
  schema: ({ image }) =>
    z.object({
      logo: image(),
      tagline: z.string(),
      // Billeder, der er lavet eller ændret med AI (feltet "AI" i Medier). Sættes af payload-loader, ikke i site.json.
      aiBilleder: z.array(z.object({ fil: z.string(), type: z.enum(['lavet', 'aendret']) })).default([]),
      phone: z.object({ label: z.string(), href: href }),
      email: z.string(),
      menu: z.array(
        link.extend({
          allLabel: z.string().optional().describe('Linket under introen i mega menuen'),
          intro: z.string().optional().describe('Kort tekst under overskriften i mega menuen'),
          children: z.array(link).optional().describe('Undersider i mega menuen (kun sider, der findes)'),
          cards: z
            .array(z.object({ kicker: z.string(), title: z.string(), href: href, image: z.object({ src: image(), alt: z.string(), position: z.string().optional() }) }))
            .optional()
            .describe('To billeder i højre side af mega menuen (4:5)'),
        }),
      ),
      megaLinks: z.array(link).optional().describe('Små links under undersiderne i mega menuen'),
      cta: link,
      locations: z.array(
        z.object({ name: z.string(), lines: z.array(z.string()), phone: z.string().optional(), email: z.string().optional() }),
      ),
      legal: z.array(z.object({ label: z.string(), href: href.optional() })),
      // SEO og GEO for hele sitet: navn, adresse til canonical og sitemap, standard-delingsbillede og virksomhedsoplysninger til strukturerede data.
      seo: z
        .object({
          siteName: z.string().default('MarkOn'),
          siteUrl: z.string().default('https://markon-dk.netlify.app').describe('Websitets rigtige adresse uden / til sidst'),
          defaultOgImage: image().optional(),
          legalName: z.string().optional(),
          vatId: z.string().optional().describe('CVR-nummer'),
          description: z.string().optional().describe('Kort beskrivelse af MarkOn til strukturerede data og llms.txt'),
          sameAs: z.array(z.string()).default([]).describe('Profiler, fx LinkedIn og Instagram'),
        })
        .default({ siteName: 'MarkOn', siteUrl: 'https://markon-dk.netlify.app', sameAs: [] }),
      // Banner øverst på alle sider i en periode (Site → Banner). Start og slut er ISO-tidspunkter.
      banner: z
        .object({
          aktiv: z.boolean().default(false),
          tekst: z.string().optional().describe('Kort tekst, med **fed**, *kursiv* og [links](/side/)'),
          link: z.object({ label: z.string().optional(), href: href.optional() }).optional(),
          start: z.string().optional(),
          slut: z.string().optional(),
        })
        .optional(),
      // Google Tag Manager og cookiebanner (Site → Tracking). Tomt = intet indsættes.
      tracking: z
        .object({
          gtmId: z.string().optional(),
          cmp: z.enum(['ingen', 'cookiebot', 'cookieinformation']).default('ingen'),
          cmpId: z.string().optional(),
        })
        .optional(),
      staff: z
        .array(
          z.object({
            title: z.string(),
            people: z.array(
              z.object({
                name: z.string(),
                role: z.string().optional(),
                photo: z.object({ src: image(), alt: z.string(), position: z.string().optional() }).optional(),
                phone: z.object({ label: z.string(), number: z.string() }).optional(),
                email: z.string().optional(),
              }),
            ),
          }),
        )
        .describe('Medarbejderne på Om os og Kontakt (Mød holdet). "Ledelse og salg" først.'),
    }),
});

export const collections = { sider, site };
