import type { APIRoute } from 'astro';
import { getCollection, getEntry } from 'astro:content';
import { abs, isHidden, isPreview } from '../lib/seo';
import { plainText } from '../lib/rich';

/*
 * llms.txt (GEO): en kort, læsbar oversigt over MarkOn og sidernes indhold til AI-søgemaskiner
 * og assistenter. Se llmstxt.org. Bygges automatisk ud fra Site og siderne i CMS'et.
 */
const plain = plainText;

export const GET: APIRoute = async () => {
  const site = (await getEntry('site', 'site'))!.data;
  // Preview (kladder): ingen sider, som i sitemap.xml.
  const pages = isPreview ? [] : (await getCollection('sider')).map((p) => p.data).filter((p) => !isHidden(p));
  // Ét punkt pr. side; "Kort fortalt" står under linket, når det er udfyldt.
  const item = (p: (typeof pages)[number]) =>
    `- [${plain(p.seo.title.split(' | ')[0])}](${abs(site, p.url)}): ${plain(p.seo.description)}` +
    (p.seo.summary?.trim() ? `\n  ${plain(p.seo.summary)}` : '');
  const section = (title: string, prefix: string) => {
    const list = pages.filter((p) => p.url !== '/' && p.url.startsWith(prefix)).sort((a, b) => a.url.localeCompare(b.url));
    return list.length ? `\n## ${title}\n\n${list.map(item).join('\n')}\n` : '';
  };
  const used = ['/merchandise/', '/firmagaver/', '/firmajulegaver/', '/firmatoej/', '/inspiration/'];
  const other = pages.filter((p) => p.url !== '/' && !used.some((u) => p.url.startsWith(u)));
  const front = pages.find((p) => p.url === '/');
  const contact = [site.phone.label && `Telefon: ${site.phone.label}`, `Mail: ${site.email}`, ...site.locations.map((l) => `${l.name}: ${l.lines.join(', ')}`)].filter(Boolean);
  const body = [
    `# ${site.seo.siteName}`,
    '',
    `> ${plain(site.seo.description || front?.seo.description || site.tagline)}`,
    '',
    contact.map((c) => `- ${c}`).join('\n'),
    section('Merchandise', '/merchandise/'),
    section('Firmagaver', '/firmagaver/') + section('Julegaver', '/firmajulegaver/'),
    section('Firmatøj', '/firmatoej/'),
    section('Inspiration og cases', '/inspiration/'),
    other.length ? `\n## Andet\n\n${other.map(item).join('\n')}\n` : '',
  ].join('\n');
  return new Response(body.replace(/\n{3,}/g, '\n\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
