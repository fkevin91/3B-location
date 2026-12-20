<script setup lang="ts">
import { rentalModes, rentalServices } from '#data/rentalModes'
</script>

<template>
  <section id="durees" class="scroll-mt-24 bg-slate-50 py-16 pb-28 sm:py-20 sm:pb-20" aria-labelledby="durees-heading">
    <div class="mx-auto grid max-w-content gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:items-start">
      <div>
        <h2 id="durees-heading" class="text-3xl font-bold sm:text-4xl">
          Votre formule sur mesure
        </h2>
        <p class="mt-3 text-slate-600">
          Courte · Moyenne · Longue durée
        </p>

        <ul class="mt-6 space-y-3">
          <li
            v-for="mode in rentalModes"
            :key="mode.id"
            class="flex gap-3 text-sm leading-relaxed sm:text-base"
          >
            <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-orange" aria-hidden="true" />
            <span>
              <strong class="font-semibold">{{ mode.label }}</strong>
              ({{ mode.detail }})
            </span>
          </li>
        </ul>

        <p class="mt-6 text-sm leading-relaxed text-slate-600">
          {{ rentalServices.join(', ') }} : à la carte, selon votre demande.
        </p>
      </div>

      <QuotesQuoteQuickForm />
    </div>
  </section>
</template>
