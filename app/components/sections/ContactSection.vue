<script setup lang="ts">
import { siteConfig } from '#data/siteConfig'
</script>

<template>
  <section id="contact" class="scroll-mt-24 bg-white py-16 sm:py-20" aria-labelledby="contact-heading">
    <div class="mx-auto grid max-w-content gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center">
      <div>
        <p class="kicker">Contact</p>
        <h2 id="contact-heading" class="mt-2 text-4xl sm:text-5xl">
          Serres-Castet, aux portes de Pau
        </h2>
        <p class="mt-3 text-brand-anthracite/75">
          {{ siteConfig.location.addressLine }}
        </p>

        <dl class="mt-8 space-y-5 text-sm">
          <div>
            <dt class="font-semibold">Téléphone</dt>
            <dd class="mt-1">
              <a :href="siteConfig.contact.phoneHref" class="font-display text-4xl text-brand-orange hover:underline">
                {{ siteConfig.contact.phoneDisplay }}
              </a>
            </dd>
          </div>
          <div>
            <dt class="font-semibold">Email</dt>
            <dd class="mt-1">
              <a :href="`mailto:${siteConfig.contact.email}`" class="hover:text-brand-orange">
                {{ siteConfig.contact.email }}
              </a>
            </dd>
          </div>
          <div>
            <dt class="font-semibold">Horaires</dt>
            <dd class="mt-1 space-y-1 text-brand-anthracite/75">
              <p v-for="row in siteConfig.hours.detail" :key="row.days">
                {{ row.days }} · {{ row.value }}
              </p>
            </dd>
          </div>
        </dl>

        <div class="mt-8 flex flex-wrap gap-3">
          <a
            :href="siteConfig.location.mapsUrl"
            class="btn-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Itinéraire
          </a>
          <a
            :href="siteConfig.brand.facebookUrl"
            class="inline-flex items-center border border-brand-anthracite/15 px-5 py-3 text-sm font-semibold hover:border-brand-orange hover:text-brand-orange"
            target="_blank"
            rel="noopener noreferrer"
          >
            Page Facebook
          </a>
        </div>
      </div>

      <div class="overflow-hidden bg-surface">
        <img
          :src="siteConfig.assets.parc.src"
          :alt="siteConfig.assets.parc.alt"
          class="aspect-[4/3] w-full object-cover object-[center_60%]"
          width="960"
          height="720"
          loading="lazy"
        >
        <div class="p-6 sm:p-8">
          <p class="kicker">Venir nous voir</p>
          <h3 class="mt-2 text-3xl">Le parc est sur place</h3>
          <p class="mt-3 text-sm leading-relaxed text-brand-anthracite/75">
            Stationnement sur place, accès professionnels. Pour une urgence pendant les horaires d’ouverture,
            le téléphone reste le plus direct.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
