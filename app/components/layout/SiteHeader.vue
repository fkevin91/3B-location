<script setup lang="ts">
import { siteConfig } from '#data/siteConfig'

const { open, isOpen } = useQuoteDrawer()
const menuOpen = ref(false)

const links = [
  { href: '#besoins', label: 'Besoins' },
  { href: '#parc', label: 'Parc' },
  { href: '#formules', label: 'Durées' },
  { href: '#contact', label: 'Contact' },
]

function closeMenu() {
  menuOpen.value = false
}

function onQuote() {
  closeMenu()
  open()
}

watch(menuOpen, (openMenu) => {
  if (!import.meta.client || isOpen.value) return
  document.body.style.overflow = openMenu ? 'hidden' : ''
})

onUnmounted(() => {
  if (import.meta.client) document.body.style.overflow = ''
})
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-brand-anthracite/10 bg-[#f7f4ef]/95 backdrop-blur-md">
    <div class="mx-auto flex max-w-content items-center justify-between gap-3 px-4 py-3 sm:px-6">
      <a
        href="#top"
        class="flex shrink-0 items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
        @click="closeMenu"
      >
        <img
          :src="siteConfig.assets.logo.src"
          :alt="siteConfig.assets.logo.alt"
          class="h-11 w-auto sm:h-12"
          width="92"
          height="70"
        >
      </a>

      <nav class="hidden items-center gap-7 text-[0.95rem] font-medium text-brand-anthracite/75 lg:flex" aria-label="Navigation principale">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          class="transition-colors hover:text-brand-orange"
        >
          {{ link.label }}
        </a>
      </nav>

      <div class="flex items-center gap-2 sm:gap-3">
        <a
          :href="siteConfig.contact.phoneHref"
          class="hidden items-center text-sm font-semibold text-brand-anthracite transition-colors hover:text-brand-orange md:inline-flex"
        >
          <span class="font-display text-lg tracking-wide">{{ siteConfig.contact.phoneDisplay }}</span>
        </a>

        <a
          :href="siteConfig.contact.phoneHref"
          class="inline-flex h-11 w-11 items-center justify-center border border-brand-anthracite/15 text-brand-anthracite md:hidden"
          :aria-label="`Appeler ${siteConfig.contact.phoneDisplay}`"
        >
          <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6.5 4.8h2.2l1.1 3.2-1.5 1.1a12.5 12.5 0 0 0 5.6 5.6l1.1-1.5 3.2 1.1v2.2c0 .7-.6 1.3-1.3 1.3C10.4 18.8 5.2 13.6 5.2 6.1c0-.7.6-1.3 1.3-1.3Z" />
          </svg>
        </a>

        <button
          type="button"
          class="btn-primary hidden px-4 py-2.5 sm:inline-flex"
          @click="open()"
        >
          Demander un devis
        </button>

        <button
          type="button"
          class="inline-flex h-11 w-11 items-center justify-center border border-brand-anthracite/15 lg:hidden"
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
      class="border-t border-brand-anthracite/10 bg-[#f7f4ef] px-4 py-4 lg:hidden"
    >
      <nav class="flex flex-col" aria-label="Navigation mobile">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          class="border-b border-brand-anthracite/10 py-3 text-base font-medium"
          @click="closeMenu"
        >
          {{ link.label }}
        </a>
      </nav>
      <button
        type="button"
        class="btn-primary mt-4 w-full"
        @click="onQuote"
      >
        Demander un devis
      </button>
    </div>
  </header>
</template>
