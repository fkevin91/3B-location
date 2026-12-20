<script setup lang="ts">
import { siteConfig } from '#data/siteConfig'
import { reassuranceItems } from '#data/reassurance'
</script>

<template>
  <section id="engagement" class="scroll-mt-24 bg-surface py-16 sm:py-20" aria-labelledby="engagement-heading">
    <div class="mx-auto grid max-w-content gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
      <div class="relative overflow-hidden bg-neutral-200">
        <img
          :src="siteConfig.assets.equipmentHighlight.src"
          :alt="siteConfig.assets.equipmentHighlight.alt"
          class="aspect-[4/3] h-full w-full object-cover"
          width="1024"
          height="768"
          loading="lazy"
        >
      </div>

      <div>
        <p class="kicker">Pourquoi nous appeler</p>
        <h2 id="engagement-heading" class="mt-2 text-4xl sm:text-5xl">
          Une équipe locale, joignable, concrète
        </h2>
        <p class="mt-3 text-brand-anthracite/75">
          Proximité, réactivité et confiance : on reste sur la zone Pau / Serres-Castet,
          avec un interlocuteur pour vos locations de poids lourds.
        </p>

        <ul class="mt-8 space-y-5">
          <li
            v-for="item in reassuranceItems"
            :key="item.id"
            class="border-l-2 border-brand-orange pl-4"
          >
            <h3 class="font-sans text-base font-semibold">{{ item.title }}</h3>
            <p class="mt-1 text-sm leading-relaxed text-brand-anthracite/70">
              {{ item.description }}
            </p>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
