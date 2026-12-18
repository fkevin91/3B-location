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
        <p class="text-sm font-semibold uppercase tracking-wide text-brand-orange">
          Formules
        </p>
        <h2 id="formules-heading" class="mt-2 text-3xl font-semibold tracking-tight text-brand-anthracite sm:text-4xl">
          Courte, moyenne et longue durée
        </h2>
        <p class="mt-3 text-brand-anthracite/75">
          Sur mesure selon votre activité. Garanties, entretien, pneus et assistance :
          à la carte, selon la demande.
        </p>
      </div>

      <div class="mt-10 grid gap-5 lg:grid-cols-3">
        <article
          v-for="(mode, index) in rentalModes"
          :key="mode.id"
          class="flex flex-col border border-brand-anthracite/10 bg-white p-6"
          :class="index === 2 ? 'ring-2 ring-brand-orange/40' : ''"
        >
          <p class="text-xs font-semibold uppercase tracking-wider text-brand-orange">
            {{ mode.subtitle }}
          </p>
          <h3 class="mt-2 text-xl font-semibold text-brand-anthracite">
            {{ mode.label }}
          </h3>
          <p class="mt-3 flex-1 text-sm leading-relaxed text-brand-anthracite/70">
            {{ mode.description }}
          </p>
          <ul class="mt-5 space-y-2">
            <li
              v-for="item in mode.highlights"
              :key="item"
              class="flex items-start gap-2 text-sm text-brand-anthracite/80"
            >
              <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-orange" aria-hidden="true" />
              {{ item }}
            </li>
          </ul>
          <button
            type="button"
            class="mt-6 inline-flex w-full items-center justify-center rounded-sm border border-brand-anthracite/15 px-4 py-3 text-sm font-semibold text-brand-anthracite transition-colors hover:border-brand-orange hover:text-brand-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
            @click="requestQuote(mode.id)"
          >
            Préparer mon devis
          </button>
        </article>
      </div>
    </div>
  </section>
</template>
