// @ts-check

import tailwindcss from '@tailwindcss/vite'
import { defineConfig, fontProviders } from 'astro/config'

import sanity from '@sanity/astro'
import sitemap from '@astrojs/sitemap'

// https://astro.build/config
export default defineConfig({
  vite: { plugins: [tailwindcss()] },
  site: 'https://astro-blog.mattspycrafter.workers.dev',

  integrations: [
    sanity({
      projectId: 'pt200zd3',
      dataset: 'production',
      useCdn: false,
    }),
    sitemap(),
  ],

  fonts: [
    {
      name: 'Fraunces',
      cssVariable: '--font-fraunces',
      provider: fontProviders.fontsource(),
      weights: [400, 600],
    },
    {
      name: 'Literata',
      cssVariable: '--font-literata',
      provider: fontProviders.fontsource(),
      weights: [400],
    },
    {
      name: 'Manrope',
      cssVariable: '--font-manrope',
      provider: fontProviders.fontsource(),
      weights: [500],
    },
  ],
})
