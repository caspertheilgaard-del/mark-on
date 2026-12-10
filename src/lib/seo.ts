import { getImage } from 'astro:assets';
import type { CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';
import { plainText } from './rich';

/*
 * SEO og GEO: absolutte adresser, delingsbillede og strukturerede data (JSON-LD).
 * Alt bygges ud fra sidens indhold og Site, så redaktørerne kun skal udfylde felterne i CMS'et.
 */

type Page = CollectionEntry<'sider'>['data'];
type Site = CollectionEntry<'site'>['data'];

/** Er dette et preview-build med kladder (markon-preview)? */
export const isPreview = process.env.PAYLOAD_DRAFTS === 'true';

const plain = plainText;

export const siteUrl = (site: Site) => site.seo.siteUrl.replace(/\/$/, '');
export const abs = (site: Site, path: string) => new URL(path, `${siteUrl(site)}/`).href;

/** Adressen på den redigerbare 404-side i CMS'et. Den bliver til dist/404.html (src/pages/404.astro). */
export const NOT_FOUND_URL = '/404/';

/** Skal siden skjules for søgemaskiner, sitemap og llms.txt? (noindex, kampagneside eller 404-siden) */
export const isHidden = (page: Page) => Boolean(page.seo.noindex || page.kampagne || page.url === NOT_FOUND_URL);

/** Toppens første billede bruges som delingsbillede, hvis siden ikke har sit eget. */
function heroImage(page: Page): ImageMetadata | undefined {
  const hero = page.blocks.find((b) => b.type === 'hero');
  if (!hero || hero.type !== 'hero' || !hero.media) return undefined;
  const m = hero.media;
  if (m.kind === 'image') return m.image.src;
  if (m.kind === 'swap') return m.images[0];
  if (m.kind === 'collage') return m.images[0]?.src;
  if (m.kind === 'pair') return m.items[0]?.image.src;
  return undefined;
}

/** Delingsbillede i 1200×630 (JPG), som Facebook, LinkedIn og Slack viser bedst. */
export async function ogImage(page: Page, site: Site) {
  const src = page.seo.ogImage ?? heroImage(page) ?? site.seo.defaultOgImage;
  if (!src) return undefined;
  const img = await getImage({ src, width: 1200, height: 630, fit: 'cover', format: 'jpg' });
  return { url: abs(site, img.src), width: 1200, height: 630 };
}

function postalAddress(lines: string[]) {
  const [street, cityLine = ''] = lines;
  const m = cityLine.match(/^(\d{4})\s+(.+)$/);
  return {
    '@type': 'PostalAddress',
    streetAddress: street,
    ...(m ? { postalCode: m[1], addressLocality: m[2] } : { addressLocality: cityLine }),
    addressCountry: 'DK',
  };
}

/** Strukturerede data for siden: virksomhed, website, side, brødkrummer og FAQ. */
export async function jsonLd(page: Page, site: Site, pageUrl: string, image?: string) {
  const base = siteUrl(site);
  const logo = await getImage({ src: site.logo, width: 512, format: 'png' });
  const org = {
    '@type': 'Organization',
    '@id': `${base}/#organisation`,
    name: site.seo.siteName,
    ...(site.seo.legalName ? { legalName: site.seo.legalName } : {}),
    url: `${base}/`,
    logo: abs(site, logo.src),
    ...(site.seo.description ? { description: site.seo.description } : {}),
    email: site.email,
    telephone: site.phone.href.replace(/^tel:/, ''),
    ...(site.seo.vatId ? { vatID: site.seo.vatId } : {}),
    address: site.locations.map((l) => postalAddress(l.lines)),
    ...(site.seo.sameAs.length ? { sameAs: site.seo.sameAs } : {}),
  };
  const website = { '@type': 'WebSite', '@id': `${base}/#website`, url: `${base}/`, name: site.seo.siteName, inLanguage: 'da-DK', publisher: { '@id': org['@id'] } };
  const webpage = {
    '@type': 'WebPage',
    '@id': `${pageUrl}#side`,
    url: pageUrl,
    name: page.seo.title,
    description: page.seo.description,
    // "Kort fortalt" fra CMS'et: et kort resumé, som AI-søgning kan citere.
    ...(page.seo.summary?.trim() ? { abstract: plain(page.seo.summary) } : {}),
    inLanguage: 'da-DK',
    isPartOf: { '@id': website['@id'] },
    about: { '@id': org['@id'] },
    ...(image ? { primaryImageOfPage: { '@type': 'ImageObject', url: image } } : {}),
  };
  const graph: Record<string, unknown>[] = [org, website, webpage];

  if (page.breadcrumbs?.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: page.breadcrumbs.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: plain(c.label),
        item: c.href ? abs(site, c.href) : pageUrl,
      })),
    });
  }

  const faqs = page.blocks.flatMap((b) => (b.type === 'faq' ? b.items : []));
  if (faqs.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map((q) => ({
        '@type': 'Question',
        name: plain(q.question),
        acceptedAnswer: { '@type': 'Answer', text: plain(q.answer.join(' ')) },
      })),
    });
  }

  // "</" må ikke stå råt inde i <script>
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}
