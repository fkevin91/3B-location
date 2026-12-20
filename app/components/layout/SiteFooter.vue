<script setup lang="ts">
import { siteConfig } from '#data/siteConfig'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="bg-brand-anthracite pb-24 text-white sm:pb-0">
    <div class="mx-auto grid max-w-content gap-8 px-4 py-12 sm:grid-cols-3 sm:px-6">
      <div>
        <div class="inline-flex bg-white px-3 py-2">
          <img
            :src="siteConfig.assets.logo.src"
            :alt="siteConfig.assets.logo.alt"
            class="h-12 w-auto"
            width="92"
            height="70"
          >
        </div>
        <p class="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
          {{ siteConfig.brand.tagline }}
          {{ siteConfig.brand.accroche }}
        </p>
      </div>

      <div>
        <h2 class="font-sans text-xs font-semibold uppercase tracking-wider text-brand-orange">
          Contact
        </h2>
        <ul class="mt-3 space-y-2 text-sm text-white/80">
          <li>{{ siteConfig.location.addressLine }}</li>
          <li>
            <a :href="siteConfig.contact.phoneHref" class="hover:text-brand-orange">
              {{ siteConfig.contact.phoneDisplay }}
            </a>
          </li>
          <li>
            <a :href="`mailto:${siteConfig.contact.email}`" class="hover:text-brand-orange">
              {{ siteConfig.contact.email }}
            </a>
          </li>
          <li>{{ siteConfig.hours.summary }}</li>
        </ul>
      </div>

      <div>
        <h2 class="font-sans text-xs font-semibold uppercase tracking-wider text-brand-orange">
          Informations légales
        </h2>
        <ul class="mt-3 space-y-2 text-sm text-white/70">
          <li>{{ siteConfig.brand.legalName }} · {{ siteConfig.brand.legalForm }}</li>
          <li>SIRET {{ siteConfig.legal.siret }}</li>
          <li>{{ siteConfig.legal.rcs }}</li>
          <li>Capital {{ siteConfig.legal.capital }}</li>
        </ul>
      </div>
    </div>

    <div class="border-t border-white/10">
      <div class="mx-auto flex max-w-content flex-col gap-2 px-4 py-4 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>© {{ year }} {{ siteConfig.brand.legalName }} — Tous droits réservés.</p>
        <a
          :href="siteConfig.brand.facebookUrl"
          class="hover:text-brand-orange"
          target="_blank"
          rel="noopener noreferrer"
        >
          Facebook
        </a>
      </div>
    </div>
  </footer>
</template>
