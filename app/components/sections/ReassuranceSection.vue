<script setup lang="ts">
import { siteConfig } from '#data/siteConfig'
import { reassuranceItems } from '#data/reassurance'
</script>

<template>
  <section id="engagement" class="scroll-mt-24 bg-white py-16 sm:py-20" aria-labelledby="engagement-heading">
    <div class="mx-auto max-w-content px-4 sm:px-6">
      <div class="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div class="relative aspect-[4/3] overflow-hidden bg-neutral-200 lg:aspect-[5/4]">
          <img
            :src="siteConfig.assets.equipmentHighlight.src"
            :alt="siteConfig.assets.equipmentHighlight.alt"
            class="h-full w-full object-cover"
            width="900"
            height="720"
            loading="lazy"
          >
          <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-anthracite/80 to-transparent p-5">
            <p class="text-sm font-semibold text-white">
              Familial & indépendant — Serres-Castet
            </p>
            <p class="mt-1 text-sm text-white/75">
              Hayon · Double hayon · Hydraulique
            </p>
          </div>
        </div>

        <div>
          <p class="text-sm font-semibold uppercase tracking-wide text-brand-orange">
            Pourquoi 3B Location
          </p>
          <h2 id="engagement-heading" class="mt-2 text-3xl font-semibold tracking-tight text-brand-anthracite sm:text-4xl">
            Une équipe locale, un parc qui avance avec vous
          </h2>
          <p class="mt-3 text-brand-anthracite/75">
            Entrée par besoin, réassurance anti-arrêt de chantier, devis sans friction —
            l’essentiel pour garder vos équipes en mouvement.
          </p>

          <ul class="mt-8 grid gap-5 sm:grid-cols-2">
            <li
              v-for="item in reassuranceItems"
              :key="item.id"
              class="border-l-2 border-brand-orange pl-4"
            >
              <h3 class="font-semibold text-brand-anthracite">
                {{ item.title }}
              </h3>
              <p class="mt-1 text-sm leading-relaxed text-brand-anthracite/70">
                {{ item.description }}
              </p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
