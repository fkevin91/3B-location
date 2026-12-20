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
      title: '3B Location — Location de poids lourds | Serres-Castet / Pau (64)',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            '3B Location, spécialiste de la location de poids lourds à Serres-Castet / Pau. Solutions adaptées aux professionnels du transport.',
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
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Barlow:wght@400;500;600;700&display=swap',
        },
      ],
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
