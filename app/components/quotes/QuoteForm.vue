<script setup lang="ts">
import { fleetFamilies, fleetEquipments } from '#data/fleetFamilies'
import { rentalModes } from '#data/rentalModes'
import type { FleetEquipmentId, FleetFamilyId } from '#types/fleet'
import type { QuoteFormPayload, RentalDurationId } from '#types/quote'

const props = defineProps<{
  initialFamily?: FleetFamilyId | ''
  initialEquipment?: FleetEquipmentId[]
  initialDuration?: RentalDurationId | ''
}>()

const emit = defineEmits<{
  success: []
}>()

const { submitQuote, buildMailtoFallback, status, errorMessage } = useFormspreeQuote()

const form = reactive<QuoteFormPayload>({
  family: props.initialFamily || '',
  equipment: [...(props.initialEquipment || [])],
  duration: props.initialDuration || '',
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

watch(
  () => [props.initialFamily, props.initialEquipment, props.initialDuration] as const,
  ([family, equipment, duration]) => {
    if (family) form.family = family
    if (equipment?.length) form.equipment = [...equipment]
    if (duration) form.duration = duration
  },
)

function toggleEquipment(id: FleetEquipmentId) {
  const idx = form.equipment.indexOf(id)
  if (idx >= 0) form.equipment.splice(idx, 1)
  else form.equipment.push(id)
}

const mailtoHref = computed(() => buildMailtoFallback(form))

async function onSubmit() {
  const result = await submitQuote({ ...form })
  if (result.status === 'success') emit('success')
}
</script>

<template>
  <form class="space-y-5" novalidate @submit.prevent="onSubmit">
    <!-- Honeypot anti-spam -->
    <div class="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
      <label for="quote-website">Site web</label>
      <input
        id="quote-website"
        v-model="form.website"
        type="text"
        name="website"
        tabindex="-1"
        autocomplete="off"
      >
    </div>

    <div v-if="status === 'success'" class="rounded-sm border border-green-200 bg-green-50 p-4 text-sm text-green-900" role="status">
      <p class="font-semibold">Demande envoyée</p>
      <p class="mt-1">Nous vous recontactons rapidement sur la zone Pau / Serres-Castet.</p>
    </div>

    <template v-else>
      <div class="grid gap-4 sm:grid-cols-2">
        <div class="sm:col-span-2">
          <label for="quote-family" class="block text-sm font-medium text-brand-anthracite">
            Famille de véhicule
          </label>
          <select
            id="quote-family"
            v-model="form.family"
            required
            class="mt-1.5 w-full rounded-sm border border-brand-anthracite/15 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
          >
            <option disabled value="">
              Choisir…
            </option>
            <option
              v-for="family in fleetFamilies"
              :key="family.id"
              :value="family.id"
            >
              {{ family.label }}
            </option>
          </select>
        </div>

        <fieldset class="sm:col-span-2">
          <legend class="text-sm font-medium text-brand-anthracite">
            Équipements
          </legend>
          <div class="mt-2 flex flex-wrap gap-2">
            <label
              v-for="eq in fleetEquipments"
              :key="eq.id"
              class="inline-flex cursor-pointer items-center gap-2 rounded-sm border px-3 py-2 text-sm transition-colors"
              :class="form.equipment.includes(eq.id)
                ? 'border-brand-orange bg-brand-orange/10 text-brand-anthracite'
                : 'border-brand-anthracite/15 text-brand-anthracite/80 hover:border-brand-anthracite/30'"
            >
              <input
                type="checkbox"
                class="sr-only"
                :checked="form.equipment.includes(eq.id)"
                @change="toggleEquipment(eq.id)"
              >
              {{ eq.label }}
            </label>
          </div>
        </fieldset>

        <div class="sm:col-span-2">
          <label for="quote-duration" class="block text-sm font-medium text-brand-anthracite">
            Durée souhaitée
          </label>
          <select
            id="quote-duration"
            v-model="form.duration"
            required
            class="mt-1.5 w-full rounded-sm border border-brand-anthracite/15 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
          >
            <option disabled value="">
              Choisir…
            </option>
            <option
              v-for="mode in rentalModes"
              :key="mode.id"
              :value="mode.id"
            >
              {{ mode.label }}
            </option>
          </select>
        </div>

        <div>
          <label for="quote-start" class="block text-sm font-medium text-brand-anthracite">
            Date de début
          </label>
          <input
            id="quote-start"
            v-model="form.startDate"
            type="date"
            class="mt-1.5 w-full rounded-sm border border-brand-anthracite/15 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
          >
        </div>
        <div>
          <label for="quote-end" class="block text-sm font-medium text-brand-anthracite">
            Date de fin
          </label>
          <input
            id="quote-end"
            v-model="form.endDate"
            type="date"
            class="mt-1.5 w-full rounded-sm border border-brand-anthracite/15 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
          >
        </div>

        <div class="sm:col-span-2">
          <label for="quote-km" class="block text-sm font-medium text-brand-anthracite">
            Kilométrage estimé
          </label>
          <input
            id="quote-km"
            v-model="form.estimatedMileage"
            type="text"
            inputmode="numeric"
            placeholder="Ex. 2 500 km / mois"
            class="mt-1.5 w-full rounded-sm border border-brand-anthracite/15 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
          >
        </div>

        <div>
          <label for="quote-company" class="block text-sm font-medium text-brand-anthracite">
            Entreprise
          </label>
          <input
            id="quote-company"
            v-model="form.company"
            type="text"
            required
            autocomplete="organization"
            class="mt-1.5 w-full rounded-sm border border-brand-anthracite/15 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
          >
        </div>
        <div>
          <label for="quote-name" class="block text-sm font-medium text-brand-anthracite">
            Nom du contact
          </label>
          <input
            id="quote-name"
            v-model="form.contactName"
            type="text"
            required
            autocomplete="name"
            class="mt-1.5 w-full rounded-sm border border-brand-anthracite/15 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
          >
        </div>
        <div>
          <label for="quote-phone" class="block text-sm font-medium text-brand-anthracite">
            Téléphone
          </label>
          <input
            id="quote-phone"
            v-model="form.phone"
            type="tel"
            required
            autocomplete="tel"
            class="mt-1.5 w-full rounded-sm border border-brand-anthracite/15 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
          >
        </div>
        <div>
          <label for="quote-email" class="block text-sm font-medium text-brand-anthracite">
            Email
          </label>
          <input
            id="quote-email"
            v-model="form.email"
            type="email"
            required
            autocomplete="email"
            class="mt-1.5 w-full rounded-sm border border-brand-anthracite/15 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
          >
        </div>

        <div class="sm:col-span-2">
          <label for="quote-message" class="block text-sm font-medium text-brand-anthracite">
            Précisions <span class="font-normal text-brand-anthracite/50">(optionnel)</span>
          </label>
          <textarea
            id="quote-message"
            v-model="form.message"
            rows="3"
            class="mt-1.5 w-full rounded-sm border border-brand-anthracite/15 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-orange focus:ring-1 focus:ring-brand-orange"
            placeholder="Contraintes chantier, équipements spécifiques…"
          />
        </div>
      </div>

      <div
        v-if="status === 'error'"
        class="rounded-sm border border-red-200 bg-red-50 p-3 text-sm text-red-900"
        role="alert"
      >
        <p>{{ errorMessage }}</p>
        <a
          :href="mailtoHref"
          class="mt-2 inline-block font-semibold text-brand-orange underline-offset-2 hover:underline"
        >
          Envoyer par email à la place
        </a>
      </div>

      <button
        type="submit"
        class="inline-flex w-full items-center justify-center rounded-sm bg-brand-orange px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-orange-dark disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange"
        :disabled="status === 'loading'"
      >
        <span v-if="status === 'loading'">Envoi en cours…</span>
        <span v-else>Envoyer ma demande</span>
      </button>

      <p class="text-center text-xs text-brand-anthracite/50">
        En cas de souci technique,
        <a :href="mailtoHref" class="underline underline-offset-2 hover:text-brand-orange">mailto de secours</a>.
      </p>
    </template>
  </form>
</template>
