<script setup lang="ts">
import { siteConfig } from '#data/siteConfig'

function goToQuote() {
  document.getElementById('devis')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <div
    class="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-3 pt-3 sm:hidden"
    style="padding-bottom: max(0.75rem, env(safe-area-inset-bottom))"
  >
    <div class="grid grid-cols-2 gap-2">
      <a
        :href="siteConfig.contact.phoneHref"
        class="inline-flex min-h-12 items-center justify-center rounded-md bg-brand-anthracite px-4 text-sm font-semibold text-white"
      >
        Appeler
      </a>
      <button type="button" class="btn-primary rounded-md" @click="goToQuote">
        Devis
      </button>
    </div>
  </div>
</template>
