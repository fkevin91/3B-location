<script setup lang="ts">
import { fleetFamilies, fleetEquipments } from '#data/fleetFamilies'
import { rentalModes } from '#data/rentalModes'
import { siteConfig } from '#data/siteConfig'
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

const step = ref<1 | 2>(1)
const stepError = ref('')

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

function goNext() {
  stepError.value = ''
  if (!form.duration || !form.phone.trim() || !form.contactName.trim()) {
    stepError.value = 'Indiquez au minimum la durée, votre nom et votre téléphone.'
    return
  }
  step.value = 2
}

async function onSubmit() {
  if (step.value === 1) {
    goNext()
    return
  }
  const result = await submitQuote({ ...form })
  if (result.status === 'success') emit('success')
}
</script>

<template>
  <form class="space-y-5" novalidate @submit.prevent="onSubmit">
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

    <div v-if="status === 'success'" class="border border-green-200 bg-green-50 p-4 text-sm text-green-900" role="status">
      <p class="font-semibold">Demande envoyée</p>
      <p class="mt-1">Nous vous recontactons rapidement. Urgence : {{ siteConfig.contact.phoneDisplay }}.</p>
    </div>

    <template v-else>
      <p class="text-xs font-semibold uppercase tracking-wide text-brand-anthracite/50">
        Étape {{ step }} / 2
      </p>

      <div v-if="step === 1" class="space-y-4">
        <div>
          <label for="quote-duration" class="block text-sm font-medium">Durée souhaitée <span class="text-brand-orange">*</span></label>
          <select
            id="quote-duration"
            v-model="form.duration"
            class="mt-1.5 w-full border border-brand-anthracite/15 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-orange"
          >
            <option disabled value="">Choisir…</option>
            <option v-for="mode in rentalModes" :key="mode.id" :value="mode.id">
              {{ mode.label }}
            </option>
          </select>
        </div>

        <div>
          <label for="quote-family" class="block text-sm font-medium">Famille de véhicule</label>
          <select
            id="quote-family"
            v-model="form.family"
            class="mt-1.5 w-full border border-brand-anthracite/15 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-orange"
          >
            <option value="">Je ne sais pas encore</option>
            <option v-for="family in fleetFamilies" :key="family.id" :value="family.id">
              {{ family.label }}
            </option>
          </select>
        </div>

        <div>
          <label for="quote-name" class="block text-sm font-medium">Nom <span class="text-brand-orange">*</span></label>
          <input
            id="quote-name"
            v-model="form.contactName"
            type="text"
            autocomplete="name"
            class="mt-1.5 w-full border border-brand-anthracite/15 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-orange"
          >
        </div>

        <div>
          <label for="quote-phone" class="block text-sm font-medium">Téléphone <span class="text-brand-orange">*</span></label>
          <input
            id="quote-phone"
            v-model="form.phone"
            type="tel"
            autocomplete="tel"
            class="mt-1.5 w-full border border-brand-anthracite/15 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-orange"
          >
        </div>

        <p v-if="stepError" class="text-sm text-red-700" role="alert">{{ stepError }}</p>

        <button type="submit" class="btn-primary w-full">
          Continuer
        </button>
        <p class="text-center text-xs text-brand-anthracite/55">
          Ou appelez directement
          <a :href="siteConfig.contact.phoneHref" class="font-semibold text-brand-orange">{{ siteConfig.contact.phoneDisplay }}</a>
        </p>
      </div>

      <div v-else class="space-y-4">
        <fieldset>
          <legend class="text-sm font-medium">Équipements</legend>
          <div class="mt-2 flex flex-wrap gap-2">
            <label
              v-for="eq in fleetEquipments"
              :key="eq.id"
              class="inline-flex cursor-pointer items-center border px-3 py-2 text-sm"
              :class="form.equipment.includes(eq.id)
                ? 'border-brand-orange bg-brand-orange/10'
                : 'border-brand-anthracite/15'"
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

        <div class="grid gap-4 sm:grid-cols-2">
          <div>
            <label for="quote-start" class="block text-sm font-medium">Début</label>
            <input id="quote-start" v-model="form.startDate" type="date" class="mt-1.5 w-full border border-brand-anthracite/15 px-3 py-2.5 text-sm outline-none focus:border-brand-orange">
          </div>
          <div>
            <label for="quote-end" class="block text-sm font-medium">Fin</label>
            <input id="quote-end" v-model="form.endDate" type="date" class="mt-1.5 w-full border border-brand-anthracite/15 px-3 py-2.5 text-sm outline-none focus:border-brand-orange">
          </div>
        </div>

        <div>
          <label for="quote-company" class="block text-sm font-medium">Entreprise</label>
          <input id="quote-company" v-model="form.company" type="text" autocomplete="organization" class="mt-1.5 w-full border border-brand-anthracite/15 px-3 py-2.5 text-sm outline-none focus:border-brand-orange">
        </div>

        <div>
          <label for="quote-email" class="block text-sm font-medium">Email</label>
          <input id="quote-email" v-model="form.email" type="email" autocomplete="email" class="mt-1.5 w-full border border-brand-anthracite/15 px-3 py-2.5 text-sm outline-none focus:border-brand-orange">
        </div>

        <div>
          <label for="quote-km" class="block text-sm font-medium">Kilométrage estimé <span class="font-normal text-brand-anthracite/50">(optionnel)</span></label>
          <input id="quote-km" v-model="form.estimatedMileage" type="text" class="mt-1.5 w-full border border-brand-anthracite/15 px-3 py-2.5 text-sm outline-none focus:border-brand-orange" placeholder="Ex. 2 500 km / mois">
        </div>

        <div>
          <label for="quote-message" class="block text-sm font-medium">Précisions <span class="font-normal text-brand-anthracite/50">(optionnel)</span></label>
          <textarea id="quote-message" v-model="form.message" rows="3" class="mt-1.5 w-full border border-brand-anthracite/15 px-3 py-2.5 text-sm outline-none focus:border-brand-orange" />
        </div>

        <div v-if="status === 'error'" class="border border-red-200 bg-red-50 p-3 text-sm text-red-900" role="alert">
          <p>{{ errorMessage }}</p>
          <a :href="mailtoHref" class="mt-2 inline-block font-semibold text-brand-orange underline-offset-2 hover:underline">
            Envoyer par email à la place
          </a>
        </div>

        <div class="grid grid-cols-2 gap-2">
          <button type="button" class="border border-brand-anthracite/15 px-4 py-3 text-sm font-semibold" @click="step = 1">
            Retour
          </button>
          <button type="submit" class="btn-primary" :disabled="status === 'loading'">
            <span v-if="status === 'loading'">Envoi…</span>
            <span v-else>Envoyer</span>
          </button>
        </div>
      </div>
    </template>
  </form>
</template>
