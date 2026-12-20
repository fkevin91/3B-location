import type { FleetEquipmentId, FleetFamilyId } from './fleet'

/** Formules de location (sur mesure). */
export type RentalDurationId = 'courte' | 'moyenne' | 'longue'

export interface QuoteFormPayload {
  family: FleetFamilyId | ''
  equipment: FleetEquipmentId[]
  duration: RentalDurationId | ''
  startDate: string
  endDate: string
  estimatedMileage: string
  company: string
  contactName: string
  phone: string
  email: string

  /** Honeypot anti-spam — doit rester vide. */
  website: string
  message?: string
}

export type QuoteSubmitStatus = 'idle' | 'loading' | 'success' | 'error'

export interface QuoteSubmitResult {
  status: QuoteSubmitStatus
  message?: string
}
