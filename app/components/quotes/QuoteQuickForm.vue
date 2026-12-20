<script setup lang="ts">
import { listFleetFamilyOptions } from '#data/fleetRepository'
import { rentalModes } from '#data/rentalModes'
import { siteConfig } from '#data/siteConfig'
import type { QuoteFormPayload } from '#types/quote'

const familyOptions = listFleetFamilyOptions()
const { submitQuote, buildMailtoFallback, status, errorMessage } = useFormspreeQuote()

const formError = ref('')

const form = reactive<QuoteFormPayload>({
  family: '',
  equipment: [],
  duration: '',
  startDate: '',
  endDate: '',
  estimatedMileage: '',
  company: '',
  contactName: '',
  phone: '',
  email: '',
  website: '',
  message: '',
})

const mailtoHref = computed(() => buildMailtoFallback(form))

function validate() {
  if (!form.duration || !form.estimatedMileage.trim() || !form.company.trim() || !form.phone.trim()) {
    formError.value = 'Indiquez la durée, le kilométrage, l’entreprise et le téléphone.'
    return false
  }
  formError.value = ''
  return true
}

async function onSubmit() {
  if (!validate()) return
  await submitQuote({ ...form })
}
</script>

<template>
  <form id="devis" class="scroll-mt-28 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6" novalidate @submit.prevent="onSubmit">
    <h3 class="text-xl font-semibold">Demande de devis rapide</h3>

    <div class="hidden" aria-hidden="true">
      <input v-model="form.website" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
    </div>

    <div v-if="status === 'success'" class="mt-4 rounded-md border border-green-200 bg-green-50 p-4 text-sm text-green-900" role="status">
      Demande envoyée. Nous vous rappelons rapidement. Urgence : {{ siteConfig.contact.phoneDisplay }}.
    </div>

    <div v-else class="mt-4 space-y-3">
      <div class="grid gap-3 sm:grid-cols-2">
        <div>
          <label for="quote-family" class="sr-only">Type de véhicule</label>
          <select
            id="quote-family"
            v-model="form.family"
            class="field"
          >
            <option value="">Je ne sais pas encore</option>
            <option v-for="family in familyOptions" :key="family.id" :value="family.id">
              {{ family.label }}
            </option>
          </select>
        </div>
        <div>
          <label for="quote-duration" class="sr-only">Durée souhaitée</label>
          <select id="quote-duration" v-model="form.duration" class="field" required>
            <option disabled value="">Durée souhaitée</option>
            <option v-for="mode in rentalModes" :key="mode.id" :value="mode.id">
              {{ mode.label }}
            </option>
          </select>
        </div>
      </div>

      <div>
        <label for="quote-km" class="sr-only">Kilométrage estimé</label>
        <input id="quote-km" v-model="form.estimatedMileage" class="field" type="text" placeholder="Kilométrage estimé" required>
      </div>

      <div class="grid gap-3 sm:grid-cols-2">
        <div>
          <label for="quote-company" class="sr-only">Entreprise</label>
          <input id="quote-company" v-model="form.company" class="field" type="text" autocomplete="organization" placeholder="Entreprise" required>
        </div>
        <div>
          <label for="quote-phone" class="sr-only">Téléphone</label>
          <input id="quote-phone" v-model="form.phone" class="field" type="tel" autocomplete="tel" placeholder="Téléphone" required>
        </div>
      </div>

      <p v-if="formError" class="text-sm text-red-700" role="alert">{{ formError }}</p>

      <div v-if="status === 'error'" class="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-900" role="alert">
        <p>{{ errorMessage }}</p>
        <a :href="mailtoHref" class="mt-2 inline-block font-semibold text-brand-orange underline-offset-2 hover:underline">
          Envoyer par email à la place
        </a>
      </div>

      <button type="submit" class="btn-primary w-full rounded-md" :disabled="status === 'loading'">
        <span v-if="status === 'loading'">Envoi…</span>
        <span v-else>Envoyer ma demande de devis</span>
      </button>
    </div>
  </form>
</template>
