<script setup lang="ts">
import { siteConfig } from '#data/siteConfig'

const config = useRuntimeConfig()
const siteUrl = (config.public.siteUrl as string) || 'https://3blocation.fr'
const ogImage = `${siteUrl}${siteConfig.assets.hero.src}`

useSeoMeta({
  title: '3B Location — Location de poids lourds | Serres-Castet / Pau (64)',
  description: siteConfig.brand.description,
  ogTitle: '3B Location — Spécialiste de la location de poids lourds',
  ogDescription: siteConfig.brand.description,
  ogType: 'website',
  ogUrl: siteUrl,
  ogImage,
  ogLocale: 'fr_FR',
  twitterCard: 'summary_large_image',
  twitterTitle: '3B Location — Location de poids lourds',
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
          streetAddress: `${siteConfig.location.street}, ${siteConfig.location.district}`,
          addressLocality: siteConfig.location.city,
          postalCode: siteConfig.location.postalCode,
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
  <div class="min-h-screen bg-surface pb-24 text-brand-anthracite sm:pb-0">
    <a
      href="#contenu"
      class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2"
    >
      Aller au contenu
    </a>
    <LayoutSiteHeader />

    <main id="contenu">
      <SectionsHeroSection />
      <SectionsNeedsSection />
      <SectionsFleetFamiliesSection />
      <SectionsRentalModesSection />
      <SectionsReassuranceSection />
      <SectionsQuoteSection />
      <SectionsContactSection />
    </main>

    <LayoutSiteFooter />
    <LayoutMobileActionBar />
    <QuotesQuoteDrawer />
  </div>
</template>
