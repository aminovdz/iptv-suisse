import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const SITE = 'https://iptv-suisse.pro';

// https://astro.build/config
export default defineConfig({
  site: SITE,
  trailingSlash: 'never',
  output: 'static',
  adapter: cloudflare({
    imageService: 'compile'
  }),
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/admin'),
      serialize(item) {
        // Normalize trailing slash on non-root paths to match canonical URLs
        let url = item.url;
        if (url !== `${SITE}/` && url.endsWith('/')) {
          url = url.slice(0, -1);
        }

        let priority = 0.7;
        let changefreq = 'weekly';

        if (
          url === `${SITE}/` ||
          url === `${SITE}/iptv-schweiz` ||
          url === `${SITE}/iptv-svizzera` ||
          url === `${SITE}/en/iptv-switzerland`
        ) {
          priority = 1.0;
          changefreq = 'daily';
        } else if (
          url === `${SITE}/iptv-sport-suisse` ||
          url === `${SITE}/alternative-cable-tv-suisse` ||
          url === `${SITE}/livescore`
        ) {
          priority = 0.9;
          changefreq = 'daily';
        } else if (url.includes('/guides') || url.includes('/compare/')) {
          priority = 0.8;
          changefreq = 'weekly';
        } else if (url.includes('/locations/')) {
          priority = 0.7;
          changefreq = 'weekly';
        } else if (
          url.endsWith('/privacy') ||
          url.endsWith('/terms') ||
          url.endsWith('/dmca') ||
          url.endsWith('/disclaimer') ||
          url.endsWith('/refund')
        ) {
          priority = 0.3;
          changefreq = 'monthly';
        }

        return {
          ...item,
          url,
          changefreq,
          priority,
          lastmod: new Date().toISOString()
        };
      }
    })
  ],
  vite: {
    plugins: [tailwindcss()]
  },
  build: {
    inlineStylesheets: 'auto'
  }
});
