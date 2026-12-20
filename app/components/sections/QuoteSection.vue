<script setup lang="ts">
import { siteConfig } from '#data/siteConfig'

const { open } = useQuoteDrawer()
</script>

<template>
  <section id="devis" class="scroll-mt-24 bg-brand-anthracite py-16 text-white sm:py-20" aria-labelledby="devis-heading">
    <div class="mx-auto flex max-w-content flex-col gap-8 px-4 sm:flex-row sm:items-end sm:justify-between sm:px-6">
      <div class="max-w-xl">
        <p class="kicker">Devis</p>
        <h2 id="devis-heading" class="mt-2 text-4xl sm:text-5xl">
          Un appel ou un devis, selon votre tempo
        </h2>
        <p class="mt-3 text-white/75">
          Le plus rapide : nous appeler. Sinon, laissez famille, durée et téléphone — on revient vers vous.
        </p>
      </div>
      <div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <a :href="siteConfig.contact.phoneHref" class="btn-primary">
          {{ siteConfig.contact.phoneDisplay }}
        </a>
        <button type="button" class="btn-ghost text-white" @click="open()">
          Ouvrir le devis
        </button>
      </div>
    </div>
  </section>
</template>
