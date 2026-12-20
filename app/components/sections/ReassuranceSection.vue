<script setup lang="ts">
import { reassuranceItems } from '#data/reassurance'
</script>

<template>
  <section id="entreprise" class="scroll-mt-24 border-b border-slate-200 bg-slate-50" aria-label="L’entreprise">
    <div class="mx-auto grid max-w-content gap-6 px-4 py-8 sm:px-6 md:grid-cols-3">
      <article
        v-for="item in reassuranceItems"
        :key="item.id"
        class="flex items-start gap-3"
      >
        <span class="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-white text-brand-anthracite ring-1 ring-slate-200" aria-hidden="true">
          <svg v-if="item.id === 'parc'" class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 15.5V8.8A1.8 1.8 0 0 1 4.8 7h8.4A1.8 1.8 0 0 1 15 8.8v6.7M15 10.5h3.2L21 13.4v2.1M3 15.5h18M7 18.2a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8Zm10 0a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8Z" />
          </svg>
          <svg v-else-if="item.id === 'locale'" class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 21s6.5-5.2 6.5-10.2A6.5 6.5 0 0 0 5.5 10.8C5.5 15.8 12 21 12 21Z" />
            <circle cx="12" cy="10.6" r="2.1" />
          </svg>
          <svg v-else class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
            <circle cx="12" cy="12" r="8" />
            <path stroke-linecap="round" d="M12 8v4.2l2.6 1.6" />
          </svg>
        </span>
        <div>
          <h2 class="text-base font-semibold">{{ item.title }}</h2>
          <p class="mt-1 text-sm text-slate-600">{{ item.description }}</p>
        </div>
      </article>
    </div>
  </section>
</template>
