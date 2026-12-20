<script setup lang="ts">
import { siteConfig } from '#data/siteConfig'

const year = new Date().getFullYear()
</script>

<template>
  <footer id="contact" class="scroll-mt-24 bg-brand-anthracite pb-24 text-white sm:pb-0">
    <div class="h-1 bg-brand-orange" />
    <div class="mx-auto grid max-w-content gap-6 px-4 py-8 text-sm sm:grid-cols-3 sm:px-6">
      <div>
        <p class="font-semibold">{{ siteConfig.brand.legalName }}</p>
        <p class="mt-2 text-white/75">{{ siteConfig.location.addressLine }}</p>
        <a
          :href="siteConfig.location.mapsUrl"
          class="mt-2 inline-block text-white/75 hover:text-brand-orange"
          target="_blank"
          rel="noopener noreferrer"
        >
          Itinéraire
        </a>
      </div>

      <div class="space-y-2 text-white/75">
        <p>
          <a :href="siteConfig.contact.phoneHref" class="hover:text-brand-orange">
            {{ siteConfig.contact.phoneDisplay }}
          </a>
        </p>
        <p>
          <a :href="`mailto:${siteConfig.contact.email}`" class="hover:text-brand-orange">
            {{ siteConfig.contact.email }}
          </a>
        </p>
        <p>{{ siteConfig.hours.summary }}</p>
        <a
          :href="siteConfig.brand.facebookUrl"
          class="inline-block hover:text-brand-orange"
          target="_blank"
          rel="noopener noreferrer"
        >
          Facebook
        </a>
      </div>

      <div class="space-y-1 text-white/65">
        <p>{{ siteConfig.brand.legalName }} · {{ siteConfig.brand.legalForm }}</p>
        <p>SIRET {{ siteConfig.legal.siret }}</p>
        <p>{{ siteConfig.legal.rcs }}</p>
        <p>Capital {{ siteConfig.legal.capital }}</p>
      </div>
    </div>

    <div class="border-t border-white/10">
      <p class="mx-auto max-w-content px-4 py-4 text-xs text-white/45 sm:px-6">
        © {{ year }} {{ siteConfig.brand.legalName }} — Tous droits réservés.
      </p>
    </div>
  </footer>
</template>
