// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

import mdx from '@astrojs/mdx';

import robotsTxt from 'astro-robots-txt';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  site: 'https://edinabazi.com',


  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [sitemap(), mdx(), robotsTxt(), react()]
});
