import type { RentalDurationId } from '../types/quote'

export interface NeedEntry {
  id: string
  title: string
  description: string
  duration: RentalDurationId
  cta: string
}

/** Entrée par situation métier — avant le catalogue. */
export const needEntries: NeedEntry[] = [
  {
    id: 'arret',
    title: 'Un camion à l’arrêt',
    description: 'Remplacement rapide pour ne pas bloquer une tournée, un chantier ou une équipe.',
    duration: 'courte',
    cta: 'Besoin urgent',
  },
  {
    id: 'pic',
    title: 'Un pic d’activité',
    description: 'Renfort sur quelques semaines ou mois, sans immobiliser votre organisation.',
    duration: 'moyenne',
    cta: 'Renfort temporaire',
  },
  {
    id: 'parc',
    title: 'Externaliser le parc',
    description: 'Une solution longue durée, avec entretien, pneus et assistance à la carte.',
    duration: 'longue',
    cta: 'Longue durée',
  },
]
