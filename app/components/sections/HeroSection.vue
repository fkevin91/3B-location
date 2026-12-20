<script setup lang="ts">
import { siteConfig } from '#data/siteConfig'

const { open } = useQuoteDrawer()
</script>

<template>
  <section
    id="top"
    class="bg-brand-anthracite text-white"
    aria-labelledby="hero-heading"
  >
    <div class="grid lg:min-h-[min(86vh,46rem)] lg:grid-cols-2">
      <div class="relative order-1 h-[36vh] min-h-[13rem] lg:order-2 lg:h-auto lg:min-h-full">
        <img
          :src="siteConfig.assets.hero.src"
          :alt="siteConfig.assets.hero.alt"
          class="absolute inset-0 h-full w-full object-cover object-[72%_center]"
          width="1369"
          height="956"
          fetchpriority="high"
        >
        <div class="absolute inset-x-0 bottom-0 hidden bg-gradient-to-t from-black/55 to-transparent px-6 py-5 lg:block">
          <p class="text-sm text-white/90">
            Parc visible à Serres-Castet
          </p>
        </div>
      </div>

      <div class="order-2 flex flex-col justify-center px-4 py-8 sm:px-6 lg:order-1 lg:py-16 lg:pl-[max(1.5rem,calc((100vw-74rem)/2+1.5rem))] lg:pr-12">
        <p class="kicker">
          <span class="sm:hidden">Serres-Castet · depuis {{ siteConfig.legal.since }}</span>
          <span class="hidden sm:inline">{{ siteConfig.location.zoneLabel }} · depuis {{ siteConfig.legal.since }}</span>
        </p>

        <h1
          id="hero-heading"
          class="mt-3 max-w-xl text-[2.6rem] leading-[0.92] text-balance sm:text-6xl lg:text-[4.4rem]"
        >
          {{ siteConfig.brand.tagline }}
        </h1>

        <div class="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <a
            :href="siteConfig.contact.phoneHref"
            class="btn-primary w-full sm:w-auto"
          >
            Appeler {{ siteConfig.contact.phoneDisplay }}
          </a>
          <button
            type="button"
            class="btn-ghost w-full text-white sm:w-auto"
            @click="open()"
          >
            Demander un devis
          </button>
        </div>

        <p class="mt-5 max-w-lg text-base leading-relaxed text-white/85 sm:text-lg">
          {{ siteConfig.brand.accroche }}
        </p>

        <p class="mt-6 text-sm text-white/65">
          {{ siteConfig.hours.summary }} · {{ siteConfig.location.addressLine }}
        </p>
      </div>
    </div>
  </section>
</template>
