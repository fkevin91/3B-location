<script setup lang="ts">
import { siteConfig } from '#data/siteConfig'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-brand-anthracite/10 bg-brand-anthracite text-white">
    <div class="mx-auto grid max-w-content gap-8 px-4 py-10 sm:grid-cols-[1.2fr_1fr_1fr] sm:px-6 sm:py-12">
      <div>
        <div class="inline-flex rounded-sm bg-white px-3 py-2">
          <img
            :src="siteConfig.assets.logo.src"
            :alt="siteConfig.assets.logo.alt"
            class="h-10 w-auto"
            width="140"
            height="70"
          >
        </div>
        <p class="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
          {{ siteConfig.brand.description }}
        </p>
      </div>

      <div>
        <h2 class="text-xs font-semibold uppercase tracking-wider text-brand-orange">
          Contact
        </h2>
        <ul class="mt-3 space-y-2 text-sm text-white/80">
          <li>{{ siteConfig.contact.addressLine }}</li>
          <li>
            <a
              :href="siteConfig.contact.phoneHref"
              class="transition-colors hover:text-brand-orange"
            >
              {{ siteConfig.contact.phoneDisplay }}
            </a>
          </li>
          <li>
            <a
              :href="`mailto:${siteConfig.contact.email}`"
              class="transition-colors hover:text-brand-orange"
            >
              {{ siteConfig.contact.email }}
            </a>
          </li>
        </ul>
      </div>

      <div>
        <h2 class="text-xs font-semibold uppercase tracking-wider text-brand-orange">
          Zone d’intervention
        </h2>
        <p class="mt-3 text-sm text-white/80">
          {{ siteConfig.location.zoneLabel }} ({{ siteConfig.location.department }})
        </p>
        <p class="mt-4 text-sm text-white/60">
          Location courte, moyenne et longue durée — parc en transition multimarque.
        </p>
      </div>
    </div>

    <div class="border-t border-white/10">
      <div class="mx-auto flex max-w-content flex-col gap-2 px-4 py-4 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          © {{ year }} {{ siteConfig.brand.legalName }} — Tous droits réservés.
        </p>
        <p>
          Site vitrine · Mentions légales à compléter (SIRET / RCS).
        </p>
      </div>
    </div>
  </footer>
</template>
