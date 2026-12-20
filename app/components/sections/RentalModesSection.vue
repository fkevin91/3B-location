<script setup lang="ts">
import { rentalModes } from '#data/rentalModes'
import type { RentalDurationId } from '#types/quote'

const { open } = useQuoteDrawer()

function requestQuote(duration: RentalDurationId) {
  open({ duration })
}
</script>

<template>
  <section id="formules" class="scroll-mt-24 bg-surface py-16 sm:py-20" aria-labelledby="formules-heading">
    <div class="mx-auto max-w-content px-4 sm:px-6">
      <div class="max-w-2xl">
        <p class="kicker">Durées</p>
        <h2 id="formules-heading" class="mt-2 text-4xl sm:text-5xl">
          Courte, moyenne, longue
        </h2>
        <p class="mt-3 text-brand-anthracite/75">
          Sur mesure. Garanties, entretien, pneus et assistance : à la carte, selon la demande.
        </p>
      </div>

      <div class="mt-10 grid gap-4 lg:grid-cols-3">
        <article
          v-for="mode in rentalModes"
          :key="mode.id"
          class="flex flex-col border border-brand-anthracite/10 bg-white p-6"
        >
          <p class="kicker">{{ mode.subtitle }}</p>
          <h3 class="mt-2 text-3xl">{{ mode.label }}</h3>
          <p class="mt-3 flex-1 text-sm leading-relaxed text-brand-anthracite/75">
            {{ mode.description }}
          </p>
          <ul class="mt-5 flex flex-wrap gap-2">
            <li
              v-for="item in mode.highlights"
              :key="item"
              class="bg-surface px-2 py-1 text-xs font-medium"
            >
              {{ item }}
            </li>
          </ul>
          <button
            type="button"
            class="mt-6 inline-flex text-sm font-semibold text-brand-orange hover:underline"
            @click="requestQuote(mode.id)"
          >
            Choisir cette durée →
          </button>
        </article>
      </div>
    </div>
  </section>
</template>
