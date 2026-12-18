<script setup lang="ts">
const {
  isOpen,
  close,
  preselectedFamily,
  preselectedEquipment,
  preselectedDuration,
  resetPresets,
} = useQuoteDrawer()

const formKey = ref(0)

watch(isOpen, (open) => {
  if (open) {
    formKey.value += 1
    document.body.style.overflow = 'hidden'
  }
  else {
    document.body.style.overflow = ''
  }
})

function onClose() {
  close()
}

function onSuccess() {
  // garder le tiroir ouvert pour afficher le succès ; reset presets après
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
      <div
        class="absolute inset-0 bg-brand-anthracite/55 backdrop-blur-[2px] transition-opacity"
        @click="onClose"
      />

      <aside
        class="absolute inset-y-0 right-0 flex w-full max-w-lg flex-col bg-white shadow-2xl"
        :class="isOpen ? 'translate-x-0' : 'translate-x-full'"
      >
        <header class="flex items-start justify-between gap-4 border-b border-brand-anthracite/10 px-5 py-4">
          <div>
            <p class="text-xs font-semibold uppercase tracking-wide text-brand-orange">
              Devis
            </p>
            <h2 id="quote-drawer-title" class="mt-1 text-xl font-semibold text-brand-anthracite">
              Votre besoin en quelques champs
            </h2>
          </div>
          <button
            type="button"
            class="inline-flex h-10 w-10 items-center justify-center rounded-sm text-brand-anthracite/60 transition-colors hover:bg-surface-muted hover:text-brand-anthracite"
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
