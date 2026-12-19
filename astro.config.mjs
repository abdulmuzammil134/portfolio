// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Change `site` when the custom domain is connected (e.g. https://abdulmuzammil.mahdlabs.com).
export default defineConfig({
  site: 'https://portfolio.abdulmuzammil134.workers.dev',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
