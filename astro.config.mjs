import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://survivalite.co.uk',
  integrations: [preact(), mdx(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
