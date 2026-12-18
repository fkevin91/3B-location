import { fileURLToPath } from 'node:url'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: ['@nuxtjs/tailwindcss'],

  tailwindcss: {
    cssPath: '~/assets/css/main.css',
    configPath: 'tailwind.config.ts',
  },

  alias: {
    '#data': fileURLToPath(new URL('./data', import.meta.url)),
    '#types': fileURLToPath(new URL('./types', import.meta.url)),
  },

  runtimeConfig: {
    public: {
      formspreeEndpoint: process.env.NUXT_PUBLIC_FORMSPREE_ENDPOINT || '',
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://3blocation.fr',
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      title: '3B Location — Location véhicules industriels | Serres-Castet / Pau (64)',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Location de tracteurs, porteurs et semi-remorques à Serres-Castet / Pau (64). Parc 111 véhicules, hayon, double hayon, hydraulique — courte, moyenne et longue durée.',
        },
        {
          name: 'geo.region',
          content: 'FR-64',
        },
        {
          name: 'geo.placename',
          content: 'Serres-Castet, Pau',
        },
        {
          name: 'keywords',
          content:
            'location camion Pau, location tracteur Serres-Castet, location porteur 64, location semi-remorque Pyrénées-Atlantiques, hayon, longue durée',
        },
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }],
    },
  },

  nitro: {
    prerender: {
      crawlLinks: true,
    },
  },

  typescript: {
    strict: true,
    typeCheck: false,
  },
})
