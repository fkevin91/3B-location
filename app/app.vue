<script setup lang="ts">
import { siteConfig } from '#data/siteConfig'

const config = useRuntimeConfig()
const siteUrl = (config.public.siteUrl as string) || 'https://3blocation.fr'
const ogImage = `${siteUrl}${siteConfig.assets.hero.src}`

useSeoMeta({
  title: '3B Location — Location véhicules industriels | Serres-Castet / Pau (64)',
  description: siteConfig.brand.description,
  ogTitle: '3B Location — Location industrielle Pau / Serres-Castet',
  ogDescription: siteConfig.brand.description,
  ogType: 'website',
  ogUrl: siteUrl,
  ogImage,
  ogLocale: 'fr_FR',
  twitterCard: 'summary_large_image',
  twitterTitle: '3B Location — Location véhicules industriels',
  twitterDescription: siteConfig.brand.description,
  twitterImage: ogImage,
  robots: 'index, follow',
})

useHead({
  link: [{ rel: 'canonical', href: siteUrl }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: siteConfig.brand.name,
        url: siteUrl,
        email: siteConfig.contact.email,
        telephone: siteConfig.contact.phoneHref.replace('tel:', ''),
        description: siteConfig.brand.description,
        address: {
          '@type': 'PostalAddress',
          addressLocality: siteConfig.location.city,
          addressRegion: siteConfig.location.department,
          addressCountry: 'FR',
        },
        areaServed: [
          siteConfig.location.city,
          siteConfig.location.area,
          'Pyrénées-Atlantiques',
        ],
      }),
    },
  ],
})
</script>

<template>
  <div class="min-h-screen bg-surface text-brand-anthracite">
    <LayoutSiteHeader />

    <main>
      <SectionsHeroSection />
      <SectionsFleetFamiliesSection />
      <SectionsRentalModesSection />
      <SectionsReassuranceSection />
      <SectionsQuoteSection />
    </main>

    <LayoutSiteFooter />
    <QuotesQuoteDrawer />
  </div>
</template>
