import type { FleetEquipmentId, FleetFamilyId } from '#types/fleet'
import type { RentalDurationId } from '#types/quote'

/**
 * État partagé du tiroir de devis (implémentation UI — étape 4).
 * Pré-sélection depuis les cartes familles / formules (étape 3).
 */
const isOpen = ref(false)
const preselectedFamily = ref<FleetFamilyId | ''>('')
const preselectedEquipment = ref<FleetEquipmentId[]>([])
const preselectedDuration = ref<RentalDurationId | ''>('')

export function useQuoteDrawer() {
  function open(options?: {
    family?: FleetFamilyId
    equipment?: FleetEquipmentId[]
    duration?: RentalDurationId
  }) {
    if (options?.family) preselectedFamily.value = options.family
    if (options?.equipment) preselectedEquipment.value = options.equipment
    if (options?.duration) preselectedDuration.value = options.duration
    isOpen.value = true
  }

  function close() {
    isOpen.value = false
  }

  function resetPresets() {
    preselectedFamily.value = ''
    preselectedEquipment.value = []
    preselectedDuration.value = ''
  }

  return {
    isOpen,
    preselectedFamily,
    preselectedEquipment,
    preselectedDuration,
    open,
    close,
    resetPresets,
  }
}
