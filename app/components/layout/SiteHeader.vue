<script setup lang="ts">
import { siteConfig } from '#data/siteConfig'

const menuOpen = ref(false)

const links = [
  { href: '#parc', label: 'Le parc' },
  { href: '#durees', label: 'Durées' },
  { href: '#entreprise', label: 'L’entreprise' },
  { href: '#contact', label: 'Contact' },
]

function closeMenu() {
  menuOpen.value = false
}

function goToQuote() {
  closeMenu()
  const section = document.getElementById('devis')
  section?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  nextTick(() => {
    document.getElementById('quote-family')?.focus()
  })
}
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
    <div class="mx-auto flex max-w-content items-center justify-between gap-3 px-4 py-3 sm:px-6">
      <a href="#top" class="flex shrink-0 items-center" aria-label="3B Location — accueil" @click="closeMenu">
        <img
          :src="siteConfig.assets.logo.src"
          :alt="siteConfig.assets.logo.alt"
          class="h-10 w-auto sm:h-11"
          width="92"
          height="70"
        >
      </a>

      <nav class="hidden items-center gap-7 text-sm font-medium text-slate-600 lg:flex" aria-label="Navigation principale">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          class="hover:text-brand-orange"
        >
          {{ link.label }}
        </a>
      </nav>

      <div class="flex items-center gap-2">
        <a
          :href="siteConfig.contact.phoneHref"
          class="hidden items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-sm font-semibold text-brand-anthracite hover:border-brand-orange hover:text-brand-orange md:inline-flex"
        >
          <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6.5 4.8h2.2l1.1 3.2-1.5 1.1a12.5 12.5 0 0 0 5.6 5.6l1.1-1.5 3.2 1.1v2.2c0 .7-.6 1.3-1.3 1.3C10.4 18.8 5.2 13.6 5.2 6.1c0-.7.6-1.3 1.3-1.3Z" />
          </svg>
          {{ siteConfig.contact.phoneDisplay }}
        </a>

        <a
          :href="siteConfig.contact.phoneHref"
          class="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 md:hidden"
          :aria-label="`Appeler ${siteConfig.contact.phoneDisplay}`"
        >
          <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6.5 4.8h2.2l1.1 3.2-1.5 1.1a12.5 12.5 0 0 0 5.6 5.6l1.1-1.5 3.2 1.1v2.2c0 .7-.6 1.3-1.3 1.3C10.4 18.8 5.2 13.6 5.2 6.1c0-.7.6-1.3 1.3-1.3Z" />
          </svg>
        </a>

        <button
          type="button"
          class="btn-primary rounded-md px-3 text-sm sm:px-4"
          aria-label="Demander un devis"
          @click="goToQuote"
        >
          <span class="sm:hidden">Devis</span>
          <span class="hidden sm:inline">Demander un devis</span>
        </button>

        <button
          type="button"
          class="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 lg:hidden"
          :aria-expanded="menuOpen"
          aria-controls="mobile-nav"
          :aria-label="menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'"
          @click="menuOpen = !menuOpen"
        >
          <svg v-if="!menuOpen" class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
          </svg>
          <svg v-else class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </div>

    <div
      v-if="menuOpen"
      id="mobile-nav"
      class="border-t border-slate-200 bg-white px-4 py-3 lg:hidden"
    >
      <nav class="flex flex-col" aria-label="Navigation mobile">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          class="border-b border-slate-100 py-3 text-base font-medium"
          @click="closeMenu"
        >
          {{ link.label }}
        </a>
      </nav>
      <button type="button" class="btn-primary mt-3 w-full rounded-md" @click="goToQuote">
        Demander un devis
      </button>
    </div>
  </header>
</template>
