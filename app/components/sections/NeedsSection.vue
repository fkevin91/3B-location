<script setup lang="ts">
import { needEntries } from '#data/needs'

const { open } = useQuoteDrawer()
</script>

<template>
  <section id="besoins" class="scroll-mt-24 bg-surface py-16 sm:py-20" aria-labelledby="besoins-heading">
    <div class="mx-auto max-w-content px-4 sm:px-6">
      <div class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div class="max-w-2xl">
          <p class="kicker">Par où commencer</p>
          <h2 id="besoins-heading" class="mt-2 text-4xl sm:text-5xl">
            Dites-nous votre situation
          </h2>
        </div>
        <p class="max-w-md text-brand-anthracite/75">
          Pas besoin de connaître le modèle exact. On part de votre contrainte, puis on vous oriente.
        </p>
      </div>

      <div class="mt-10 grid gap-4 md:grid-cols-3">
        <button
          v-for="(need, index) in needEntries"
          :key="need.id"
          type="button"
          class="group flex min-h-[16rem] flex-col border border-brand-anthracite/10 bg-white p-6 text-left transition duration-200 hover:-translate-y-0.5 hover:border-brand-orange/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
          @click="open({ duration: need.duration })"
        >
          <span class="font-display text-4xl leading-none text-brand-orange/80">0{{ index + 1 }}</span>
          <p class="kicker mt-5">{{ need.cta }}</p>
          <h3 class="mt-2 text-3xl">{{ need.title }}</h3>
          <p class="mt-3 flex-1 text-sm leading-relaxed text-brand-anthracite/70">{{ need.description }}</p>
          <span class="mt-6 inline-flex text-sm font-semibold text-brand-orange group-hover:underline">
            Préparer mon devis →
          </span>
        </button>
      </div>
    </div>
  </section>
</template>
