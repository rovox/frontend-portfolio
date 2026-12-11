import type { APIRoute } from 'astro';
import { SITE_INDEXABLE, SITE_URL } from '../config';

export const prerender = true;

export const GET: APIRoute = () => {
  // Crawlers can read noindex on test pages.
  const lines = ['User-agent: *', 'Allow: /'];
  if (SITE_INDEXABLE) lines.push('', `Sitemap: ${SITE_URL}/sitemap.xml`);
  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};

