import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build
export default defineConfig({
  site: 'https://prefabsolution.ro',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
