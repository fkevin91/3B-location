<script setup lang="ts">
import { siteConfig } from '#data/siteConfig'

const { open } = useQuoteDrawer()

function onQuoteClick() {
  open()
}
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-brand-anthracite/10 bg-white/95 backdrop-blur-sm">
    <div class="mx-auto flex max-w-content items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
      <a href="#top" class="group flex shrink-0 items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange">
        <img
          :src="siteConfig.assets.logo.src"
          :alt="siteConfig.assets.logo.alt"
          class="h-10 w-auto sm:h-12"
          width="140"
          height="70"
        >
      </a>

      <nav class="hidden items-center gap-6 text-sm font-medium text-brand-anthracite/75 lg:flex" aria-label="Navigation principale">
        <a href="#parc" class="transition-colors hover:text-brand-orange">Parc</a>
        <a href="#formules" class="transition-colors hover:text-brand-orange">Formules</a>
        <a href="#engagement" class="transition-colors hover:text-brand-orange">Engagement</a>
        <a href="#devis" class="transition-colors hover:text-brand-orange">Devis</a>
      </nav>

      <div class="flex items-center gap-2 sm:gap-4">
        <a
          :href="siteConfig.contact.phoneHref"
          class="hidden items-center gap-2 text-sm font-semibold text-brand-anthracite transition-colors hover:text-brand-orange md:inline-flex"
        >
          <span class="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-surface-muted text-brand-orange" aria-hidden="true">
            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h2.3a1 1 0 01.95.68l1.1 3.3a1 1 0 01-.27 1.06l-1.5 1.5a12 12 0 005.3 5.3l1.5-1.5a1 1 0 011.06-.27l3.3 1.1a1 1 0 01.68.95V19a2 2 0 01-2 2h-.5C9.7 21 3 14.3 3 5.5V5z" />
            </svg>
          </span>
          <span>{{ siteConfig.contact.phoneDisplay }}</span>
        </a>

        <a
          :href="siteConfig.contact.phoneHref"
          class="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-surface-muted text-brand-orange sm:hidden"
          :aria-label="`Appeler ${siteConfig.contact.phoneDisplay}`"
        >
          <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h2.3a1 1 0 01.95.68l1.1 3.3a1 1 0 01-.27 1.06l-1.5 1.5a12 12 0 005.3 5.3l1.5-1.5a1 1 0 011.06-.27l3.3 1.1a1 1 0 01.68.95V19a2 2 0 01-2 2h-.5C9.7 21 3 14.3 3 5.5V5z" />
          </svg>
        </a>

        <button
          type="button"
          class="inline-flex items-center justify-center rounded-sm bg-brand-orange px-3 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange sm:px-4"
          @click="onQuoteClick"
        >
          Demander un devis
        </button>
      </div>
    </div>
  </header>
</template>
