<script setup lang="ts">
import { siteConfig } from '#data/siteConfig'

const { open } = useQuoteDrawer()
</script>

<template>
  <section id="devis" class="scroll-mt-24 bg-brand-anthracite py-16 text-white sm:py-20" aria-labelledby="devis-heading">
    <div class="mx-auto flex max-w-content flex-col items-start justify-between gap-8 px-4 sm:flex-row sm:items-center sm:px-6">
      <div class="max-w-xl">
        <p class="text-sm font-semibold uppercase tracking-wide text-brand-orange">
          Devis
        </p>
        <h2 id="devis-heading" class="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
          Décrivez votre besoin, on revient vers vous
        </h2>
        <p class="mt-3 text-white/75">
          Famille, équipements, durée, dates — quelques champs suffisent.
          Zone {{ siteConfig.location.zoneLabel }}.
        </p>
      </div>
      <div class="flex flex-wrap gap-3">
        <button
          type="button"
          class="inline-flex items-center justify-center rounded-sm bg-brand-orange px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          @click="open()"
        >
          Ouvrir le formulaire
        </button>
        <a
          :href="siteConfig.contact.phoneHref"
          class="inline-flex items-center justify-center rounded-sm border border-white/30 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
        >
          {{ siteConfig.contact.phoneDisplay }}
        </a>
      </div>
    </div>
  </section>
</template>
