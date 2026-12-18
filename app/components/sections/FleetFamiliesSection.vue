<script setup lang="ts">
import { siteConfig } from '#data/siteConfig'
import { fleetFamilies, fleetEquipments } from '#data/fleetFamilies'
import type { FleetFamilyId } from '#types/fleet'

const { open } = useQuoteDrawer()

function equipmentLabel(id: string) {
  return fleetEquipments.find((e) => e.id === id)?.label ?? id
}

function requestQuote(familyId: FleetFamilyId) {
  open({ family: familyId })
}
</script>

<template>
  <section id="parc" class="scroll-mt-24 bg-white py-16 sm:py-20" aria-labelledby="parc-heading">
    <div class="mx-auto max-w-content px-4 sm:px-6">
      <div class="max-w-2xl">
        <p class="text-sm font-semibold uppercase tracking-wide text-brand-orange">
          Notre parc
        </p>
        <h2 id="parc-heading" class="mt-2 text-3xl font-semibold tracking-tight text-brand-anthracite sm:text-4xl">
          {{ siteConfig.fleet.vehicleCount }} véhicules, 3 grandes familles
        </h2>
        <p class="mt-3 text-brand-anthracite/75">
          Présentation par familles — pas de fiches unitaires ni de stock temps réel.
          Transition vers le multimarque pour coller à votre besoin sur {{ siteConfig.location.zoneLabel }}.
        </p>
      </div>

      <div class="mt-10 grid gap-6 lg:grid-cols-3">
        <article
          v-for="family in fleetFamilies"
          :key="family.id"
          class="group flex flex-col overflow-hidden border border-brand-anthracite/10 bg-surface"
        >
          <div class="relative aspect-[16/10] overflow-hidden bg-neutral-200">
            <img
              :src="family.image.src"
              :alt="family.image.alt"
              class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              width="800"
              height="500"
              loading="lazy"
            >
          </div>
          <div class="flex flex-1 flex-col p-5">
            <h3 class="text-xl font-semibold text-brand-anthracite">
              {{ family.label }}
            </h3>
            <p class="mt-2 flex-1 text-sm leading-relaxed text-brand-anthracite/70">
              {{ family.description }}
            </p>
            <ul
              v-if="family.equipmentHints.length"
              class="mt-4 flex flex-wrap gap-2"
            >
              <li
                v-for="eq in family.equipmentHints"
                :key="eq"
                class="rounded-sm bg-white px-2 py-1 text-xs font-medium text-brand-anthracite ring-1 ring-brand-anthracite/10"
              >
                {{ equipmentLabel(eq) }}
              </li>
            </ul>
            <button
              type="button"
              class="mt-5 inline-flex w-full items-center justify-center rounded-sm bg-brand-anthracite px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-anthracite-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
              @click="requestQuote(family.id)"
            >
              Demander un devis — {{ family.shortLabel }}
            </button>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
