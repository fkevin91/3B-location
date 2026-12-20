<script setup lang="ts">
import { siteConfig } from '#data/siteConfig'

const {
  isOpen,
  close,
  preselectedFamily,
  preselectedEquipment,
  preselectedDuration,
  resetPresets,
} = useQuoteDrawer()

const formKey = ref(0)
const closeButton = ref<HTMLButtonElement | null>(null)

watch(isOpen, (open) => {
  if (open) {
    formKey.value += 1
    document.body.style.overflow = 'hidden'
    nextTick(() => closeButton.value?.focus())
  }
  else {
    document.body.style.overflow = ''
  }
})

function onClose() {
  close()
}

function onSuccess() {
  resetPresets()
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && isOpen.value) onClose()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <div
      v-show="isOpen"
      class="fixed inset-0 z-50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-drawer-title"
    >
      <div class="absolute inset-0 bg-brand-anthracite/55" @click="onClose" />

      <aside class="absolute inset-y-0 right-0 flex w-full max-w-lg flex-col bg-[#f7f4ef] shadow-2xl">
        <header class="flex items-start justify-between gap-4 border-b border-brand-anthracite/10 px-5 py-4">
          <div>
            <p class="kicker">Devis</p>
            <h2 id="quote-drawer-title" class="mt-1 text-3xl">
              D’abord l’essentiel
            </h2>
            <a :href="siteConfig.contact.phoneHref" class="mt-1 inline-block text-sm font-semibold text-brand-orange">
              {{ siteConfig.contact.phoneDisplay }}
            </a>
          </div>
          <button
            ref="closeButton"
            type="button"
            class="inline-flex h-10 w-10 items-center justify-center text-brand-anthracite/60 hover:bg-white"
            aria-label="Fermer"
            @click="onClose"
          >
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </header>

        <div class="relative flex-1 overflow-y-auto px-5 py-5">
          <QuotesQuoteForm
            :key="formKey"
            :initial-family="preselectedFamily"
            :initial-equipment="preselectedEquipment"
            :initial-duration="preselectedDuration"
            @success="onSuccess"
          />
        </div>
      </aside>
    </div>
  </Teleport>
</template>
