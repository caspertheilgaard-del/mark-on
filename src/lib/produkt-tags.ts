/*
 * Produktlister med et tag: en Karrusel- eller Produkter-sektion med `tag` (tagget slug) fyldes med de
 * sider, der har tagget i `tags`. Virker på sidernes færdige form (som JSON-filerne), så det er ens
 * for Payload og JSON. Reglen (står også i admin):
 *   - kort skrevet i sektionen står først, derefter produktsiderne sorteret efter titel (A-Å, dansk)
 *   - højst `maxAntal` produktsider (standard 6); siden selv er aldrig med
 *   - titel: overskriften i Produkt-toppen, ellers Toppen, ellers SEO-titlen (uden " | MarkOn")
 *   - billede: første billede i Produkt-toppen, ellers billedet i Toppen, ellers en synlig pladsholder
 *   - tekst: sidens SEO-beskrivelse; link: sidens adresse
 */

type Obj = Record<string, any>;
export const DEFAULT_MAX = 6;
const TAG_BLOCKS = new Set(['carousel', 'products']);

const plain = (s: unknown) => (typeof s === 'string' ? s.replace(/\*\*/g, '').replace(/\s+/g, ' ').trim() : '');

function heroImage(hero: Obj | undefined): Obj | undefined {
  const m = hero?.media;
  if (!m) return undefined;
  if (m.kind === 'image') return m.image;
  if (m.kind === 'collage') return m.images?.[0];
  if (m.kind === 'pair') return m.items?.[0]?.image;
  if (m.kind === 'video') return m.poster;
  if (m.kind === 'swap' && m.images?.[0]) return { src: m.images[0], alt: m.alt };
  return undefined;
}

export function productCard(page: Obj): { title: string; text: string; image: Obj; href: string } {
  const blocks: Obj[] = page.blocks ?? [];
  const product = blocks.find((b) => b?.type === 'product');
  const hero = blocks.find((b) => b?.type === 'hero');
  const title = plain(product?.heading) || plain(hero?.heading) || plain(String(page.seo?.title ?? '').split(' | ')[0]) || String(page.url);
  const gallery: Obj[] = product?.gallery ?? [];
  const img = gallery.find((g) => g?.src) ?? heroImage(hero) ?? gallery[0];
  let image: Obj;
  if (img) {
    const { shape: _shape, hideOn: _hideOn, ...rest } = img;
    image = { ...rest, alt: rest.alt || title };
  } else {
    image = { alt: title, placeholder: `[BILLEDE: ${title.toUpperCase()}]` };
  }
  return { title, text: String(page.seo?.description ?? ''), image, href: String(page.url) };
}

/** Fylder sidens produktlister ud fra `pages` (alle udgivne sider i færdig form). Fjerner `tag`, `maxAntal` og `tags`. */
export function fillTaggedProducts(page: Obj, pages: Obj[]): Obj {
  const blocks = (page.blocks ?? []).map((b: Obj) => {
    if (!b || !TAG_BLOCKS.has(b.type) || !('tag' in b || 'maxAntal' in b)) return b;
    const { tag, maxAntal, ...rest } = b;
    if (!tag) return rest;
    const max = typeof maxAntal === 'number' && maxAntal > 0 ? maxAntal : DEFAULT_MAX;
    const cards = pages
      .filter((p) => p.url !== page.url && Array.isArray(p.tags) && p.tags.includes(tag))
      .map(productCard)
      .sort((a, z) => a.title.localeCompare(z.title, 'da') || a.href.localeCompare(z.href))
      .slice(0, max)
      .map((c) => ({ ...c, linkLabel: 'Se produktet' }));
    return { ...rest, items: [...(rest.items ?? []), ...cards] };
  });
  const { tags: _tags, ...out } = page;
  return { ...out, blocks };
}
