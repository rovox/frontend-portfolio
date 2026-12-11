// @ts-check
import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';

const isVercel = process.env.VERCEL === '1';
const isPages = process.env.CF_PAGES === '1';
const indexable = isVercel && process.env.VERCEL_ENV === 'production';
if (indexable && !process.env.PUBLIC_SITE_URL && !process.env.VERCEL_PROJECT_PRODUCTION_URL) {
  throw new Error('Set PUBLIC_SITE_URL or expose Vercel system environment variables.');
}
const site = new URL(
  process.env.PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'https://devrovox.vercel.app'),
).origin;

// https://astro.build/config
export default defineConfig({
  site,
  i18n: {
    locales: ['en', 'es'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
  // Optimize images at build time (sharp) — no runtime Cloudflare Images binding needed.
  adapter: isVercel || isPages ? undefined : cloudflare({ imageService: 'compile' }),
  vite: {
    define: {
      'import.meta.env.PUBLIC_SITE_URL': JSON.stringify(site),
      'import.meta.env.PUBLIC_SITE_INDEXABLE': JSON.stringify(indexable),
    },
    optimizeDeps: {
      exclude: [
        'astro/virtual-modules/transitions-router.js',
        'astro/virtual-modules/transitions-types.js',
        'astro/virtual-modules/transitions-events.js',
        'astro/virtual-modules/transitions-swap-functions.js',
      ],
    },
  },
});
