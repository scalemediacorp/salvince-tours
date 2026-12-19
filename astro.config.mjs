// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

// Legacy WordPress URLs all end in "/", so we keep trailing slashes everywhere.
// Changing URL shape would cost rankings; see docs/SEO-MIGRATION.md.
export default defineConfig({
  site: 'https://salvincetoursandtravel.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  output: 'static',
  adapter: vercel({ webAnalytics: { enabled: true } }),
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/thank-you/') && !page.includes('/api/'),
    }),
  ],
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});
