import type { APIRoute } from 'astro';
import { getCollection, getEntry } from 'astro:content';
import { abs, isHidden, isPreview } from '../lib/seo';

// Alle sider, der ikke er skjult for søgemaskiner (noindex eller kampagneside).
export const GET: APIRoute = async () => {
  const site = (await getEntry('site', 'site'))!.data;
  const pages = isPreview ? [] : (await getCollection('sider')).filter((p) => !isHidden(p.data) && !p.data.seo.canonical);
  const urls = pages
    .map((p) => p.data.url)
    .sort()
    .map((u) => `  <url><loc>${abs(site, u)}</loc></url>`)
    .join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
