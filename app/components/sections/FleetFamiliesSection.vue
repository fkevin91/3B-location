<script setup lang="ts">
import { listFleetFamilies } from '#data/fleetRepository'
import { siteConfig } from '#data/siteConfig'

const families = listFleetFamilies()
</script>

<template>
  <section id="parc" class="scroll-mt-24 bg-white py-16 sm:py-20" aria-labelledby="parc-heading">
    <div class="mx-auto max-w-content px-4 sm:px-6">
      <div class="mx-auto max-w-2xl text-center">
        <h2 id="parc-heading" class="text-3xl font-bold sm:text-4xl">
          Notre parc : {{ siteConfig.fleet.vehicleCount }} véhicules
        </h2>
        <p class="mt-3 text-slate-600">
          Du tracteur routier au porteur équipé, des solutions fiables pour votre activité.
        </p>
      </div>

      <div class="mt-10 grid gap-5 md:grid-cols-3">
        <article
          v-for="family in families"
          :key="family.id"
          class="overflow-hidden rounded-xl border border-slate-200 bg-white"
        >
          <div class="p-5 pb-4">
            <h3 class="text-xl font-semibold">{{ family.label }}</h3>
            <ul class="mt-3 flex flex-wrap gap-2">
              <li
                v-for="tag in family.tags"
                :key="tag"
                class="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
              >
                {{ tag }}
              </li>
            </ul>
          </div>
          <img
            :src="family.image.src"
            :alt="family.image.alt"
            class="aspect-[4/3] w-full object-cover"
            :style="{ objectPosition: family.image.position || 'center' }"
            width="800"
            height="600"
            loading="lazy"
          >
          <p class="px-5 py-4 text-sm text-slate-600">
            {{ family.cue }}
          </p>
        </article>
      </div>
    </div>
  </section>
</template>
