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
      <div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div class="max-w-2xl">
          <p class="kicker">Le parc</p>
          <h2 id="parc-heading" class="mt-2 text-4xl sm:text-5xl">
            Tracteurs, porteurs, semi-remorques
          </h2>
          <p class="mt-3 text-brand-anthracite/75">
            {{ siteConfig.fleet.vehicleCount }} véhicules présentés par grandes familles.
            Hayon, double hayon et hydraulique selon votre métier.
          </p>
        </div>
        <a href="#contact" class="text-sm font-semibold text-brand-orange hover:underline">
          Venir voir le parc à Serres-Castet →
        </a>
      </div>

      <figure class="mt-8 overflow-hidden bg-neutral-200">
        <img
          :src="siteConfig.assets.parc.src"
          :alt="siteConfig.assets.parc.alt"
          class="aspect-[16/10] w-full object-cover object-[center_58%] sm:aspect-[21/9]"
          width="960"
          height="720"
          loading="lazy"
        >
        <figcaption class="bg-brand-anthracite px-4 py-3 text-sm text-white/80 sm:px-5">
          Une partie du parc, devant les locaux de Serres-Castet.
        </figcaption>
      </figure>

      <div class="mt-6 grid gap-5 lg:grid-cols-3">
        <article
          v-for="family in fleetFamilies"
          :key="family.id"
          class="group flex flex-col border border-brand-anthracite/10 bg-white"
        >
          <div class="relative aspect-[5/4] overflow-hidden bg-neutral-200">
            <img
              :src="family.image.src"
              :alt="family.image.alt"
              class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              :style="{ objectPosition: family.image.position || 'center' }"
              width="800"
              height="640"
              loading="lazy"
            >
          </div>
          <div class="flex flex-1 flex-col p-5">
            <h3 class="text-3xl">{{ family.label }}</h3>
            <p class="mt-2 flex-1 text-sm leading-relaxed text-brand-anthracite/70">
              {{ family.description }}
            </p>
            <ul v-if="family.equipmentHints.length" class="mt-4 flex flex-wrap gap-2">
              <li
                v-for="eq in family.equipmentHints"
                :key="eq"
                class="bg-surface px-2 py-1 text-xs font-medium"
              >
                {{ equipmentLabel(eq) }}
              </li>
            </ul>
            <button
              type="button"
              class="mt-5 inline-flex items-center text-sm font-semibold text-brand-orange hover:underline"
              @click="requestQuote(family.id)"
            >
              Demander un devis {{ family.shortLabel.toLowerCase() }} →
            </button>
          </div>
        </article>
      </div>

      <div class="mt-8 grid overflow-hidden border border-brand-anthracite/10 lg:grid-cols-[0.9fr_1.1fr]">
        <img
          :src="siteConfig.assets.equipmentHighlight.src"
          :alt="siteConfig.assets.equipmentHighlight.alt"
          class="aspect-[16/10] h-full w-full object-cover lg:aspect-auto"
          width="1024"
          height="768"
          loading="lazy"
        >
        <div class="bg-surface p-6 sm:p-8">
          <p class="kicker">Équipements</p>
          <h3 class="mt-2 text-3xl">Selon votre métier, pas selon une fiche</h3>
          <ul class="mt-5 space-y-4">
            <li v-for="eq in fleetEquipments" :key="eq.id">
              <p class="font-semibold">{{ eq.label }}</p>
              <p class="mt-1 text-sm leading-relaxed text-brand-anthracite/70">{{ eq.description }}</p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
