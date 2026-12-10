import type { APIRoute } from 'astro';
import { getEntry } from 'astro:content';
import { abs, isPreview } from '../lib/seo';

export const GET: APIRoute = async () => {
  const site = (await getEntry('site', 'site'))!.data;
  const body = isPreview
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n\nSitemap: ${abs(site, '/sitemap.xml')}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
