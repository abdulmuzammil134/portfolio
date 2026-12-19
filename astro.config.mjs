// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Change `site` when the custom domain is connected (e.g. https://abdulmuzammil.mahdlabs.com).
export default defineConfig({
  site: 'https://abdulmuzammil.pages.dev',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
