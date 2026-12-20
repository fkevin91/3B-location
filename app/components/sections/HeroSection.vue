<script setup lang="ts">
import { siteConfig } from '#data/siteConfig'

function goToQuote() {
  document.getElementById('devis')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  nextTick(() => document.getElementById('quote-family')?.focus())
}
</script>

<template>
  <section id="top" class="relative isolate min-h-[34rem] overflow-hidden bg-brand-anthracite text-white lg:min-h-[38rem]" aria-labelledby="hero-heading">
    <img
      :src="siteConfig.assets.hero.src"
      :alt="siteConfig.assets.hero.alt"
      class="absolute inset-0 h-full w-full object-cover object-[center_62%]"
      width="960"
      height="720"
      fetchpriority="high"
    >
    <div class="absolute inset-0 bg-gradient-to-r from-brand-anthracite via-brand-anthracite/80 to-brand-anthracite/35" />
    <div class="absolute inset-0 bg-gradient-to-t from-brand-anthracite/50 via-transparent to-brand-anthracite/25" />

    <div class="relative mx-auto flex min-h-[34rem] max-w-content flex-col justify-center px-4 py-16 sm:px-6 lg:min-h-[38rem]">
      <h1 id="hero-heading" class="max-w-3xl text-4xl font-bold leading-[1.05] text-balance sm:text-5xl lg:text-6xl">
        Location de poids lourds
        <span class="mt-1 block text-brand-orange">sur mesure à Pau</span>
      </h1>

      <p class="mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
        Entreprise familiale indépendante · Parc de {{ siteConfig.fleet.vehicleCount }} véhicules · Courte, moyenne et longue durée
      </p>

      <div class="mt-8 flex flex-col gap-3 sm:flex-row">
        <button type="button" class="btn-primary rounded-md" @click="goToQuote">
          Demander un devis
        </button>
        <a :href="siteConfig.contact.phoneHref" class="btn-secondary rounded-md">
          Appeler directement ({{ siteConfig.contact.phoneDisplay }})
        </a>
      </div>
    </div>
  </section>
</template>
