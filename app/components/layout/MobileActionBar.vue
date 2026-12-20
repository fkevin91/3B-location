<script setup lang="ts">
import { siteConfig } from '#data/siteConfig'

const { open, isOpen } = useQuoteDrawer()
</script>

<template>
  <div
    v-show="!isOpen"
    class="fixed inset-x-0 bottom-0 z-40 border-t border-brand-anthracite/10 bg-white/95 px-3 pt-3 backdrop-blur-md sm:hidden"
    style="padding-bottom: max(0.75rem, env(safe-area-inset-bottom))"
  >
    <div class="grid grid-cols-2 gap-2">
      <a
        :href="siteConfig.contact.phoneHref"
        class="inline-flex items-center justify-center bg-brand-anthracite px-4 py-3 text-sm font-semibold text-white"
      >
        Appeler
      </a>
      <button
        type="button"
        class="btn-primary"
        @click="open()"
      >
        Devis
      </button>
    </div>
  </div>
</template>
