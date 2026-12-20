import type { RentalDurationId } from '../types/quote'

export interface RentalMode {
  id: RentalDurationId
  label: string
  detail: string
}

export const rentalModes: RentalMode[] = [
  {
    id: 'courte',
    label: 'Courte durée',
    detail: '1 jour à quelques semaines',
  },
  {
    id: 'moyenne',
    label: 'Moyenne durée',
    detail: 'Renfort sur plusieurs semaines ou mois',
  },
  {
    id: 'longue',
    label: 'Longue durée',
    detail: 'Gestion de flotte externalisée',
  },
]

export const rentalServices = [
  'Entretien',
  'Pneus',
  'Assurance',
  'Assistance',
] as const
