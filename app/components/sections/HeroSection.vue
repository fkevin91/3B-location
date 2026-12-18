<script setup lang="ts">
import { siteConfig } from '#data/siteConfig'
import { fleetFamilies } from '#data/fleetFamilies'
import { fleetEquipments } from '#data/fleetFamilies'

const { open } = useQuoteDrawer()

const familyLabels = fleetFamilies.map((f) => f.shortLabel)
const equipmentLabels = fleetEquipments.map((e) => e.label)
</script>

<template>
  <section
    id="top"
    class="relative isolate min-h-[min(88vh,52rem)] overflow-hidden bg-brand-anthracite text-white"
    aria-labelledby="hero-heading"
  >
    <!-- Visuel plein cadre -->
    <div class="absolute inset-0" aria-hidden="true">
      <img
        :src="siteConfig.assets.hero.src"
        :alt="siteConfig.assets.hero.alt"
        class="h-full w-full object-cover object-center"
        width="1600"
        height="900"
        fetchpriority="high"
      >
      <!-- Overlay contraste sous le texte (pas de pastilles flottantes) -->
      <div
        class="absolute inset-0 bg-gradient-to-r from-brand-anthracite via-brand-anthracite/85 to-brand-anthracite/35"
      />
      <div
        class="absolute inset-0 bg-gradient-to-t from-brand-anthracite/90 via-transparent to-brand-anthracite/40"
      />
    </div>

    <div class="relative mx-auto flex min-h-[min(88vh,52rem)] max-w-content flex-col justify-end px-4 pb-14 pt-28 sm:px-6 sm:pb-16 sm:pt-32 lg:justify-center lg:pb-20">
      <p class="text-sm font-semibold uppercase tracking-[0.2em] text-brand-orange">
        {{ siteConfig.location.zoneLabel }}
      </p>

      <h1
        id="hero-heading"
        class="mt-3 max-w-3xl font-display text-4xl leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl"
      >
        {{ siteConfig.brand.name }}
      </h1>

      <p class="mt-4 max-w-xl text-lg text-white/85 text-balance sm:text-xl">
        {{ siteConfig.fleet.vehicleCount }} véhicules ·
        {{ familyLabels.join(', ') }} ·
        options {{ equipmentLabels.join(', ').toLowerCase() }}.
        Location courte, moyenne et longue durée à Serres-Castet.
      </p>

      <div class="mt-8 flex flex-wrap items-center gap-3">
        <button
          type="button"
          class="inline-flex items-center justify-center rounded-sm bg-brand-orange px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          @click="open()"
        >
          Demander un devis
        </button>
        <a
          href="#parc"
          class="inline-flex items-center justify-center rounded-sm border border-white/35 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Voir le parc
        </a>
      </div>

      <ul class="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/15 pt-6 text-sm text-white/70">
        <li>
          <span class="font-semibold text-white">{{ siteConfig.fleet.vehicleCount }}</span>
          véhicules
        </li>
        <li class="hidden text-white/30 sm:inline" aria-hidden="true">|</li>
        <li>3 grandes familles</li>
        <li class="hidden text-white/30 sm:inline" aria-hidden="true">|</li>
        <li>Hayon · Double hayon · Hydraulique</li>
        <li class="hidden text-white/30 sm:inline" aria-hidden="true">|</li>
        <li>Transition multimarque</li>
      </ul>
    </div>
  </section>
</template>
