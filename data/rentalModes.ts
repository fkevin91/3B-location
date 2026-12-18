import type { RentalDurationId } from '../types/quote'

export interface RentalMode {
  id: RentalDurationId
  label: string
  subtitle: string
  description: string
  highlights: string[]
}

/**
 * Formules de location — sur mesure.
 * Garanties, entretien, pneus et assistance : à la carte selon la demande.
 */
export const rentalModes: RentalMode[] = [
  {
    id: 'courte',
    label: 'Courte durée',
    subtitle: 'Remplacement & pics d’activité',
    description:
      'Idéale pour un remplacement urgent, un chantier ponctuel ou un pic saisonnier. Mise à disposition rapide sur la zone Pau / Serres-Castet.',
    highlights: ['Réactivité locale', 'Besoin ponctuel', 'Options à la carte'],
  },
  {
    id: 'moyenne',
    label: 'Moyenne durée',
    subtitle: 'Projets & chantiers',
    description:
      'Pour vos projets de quelques semaines à plusieurs mois. Formule adaptée à votre organisation, sans engagement inutile.',
    highlights: ['Souplesse', 'Suivi dédié', 'Équipements selon besoin'],
  },
  {
    id: 'longue',
    label: 'Longue durée',
    subtitle: 'Parc externalisé',
    description:
      'Solution sur mesure pour externaliser tout ou partie de votre parc. Garanties, entretien, pneus et assistance modulables.',
    highlights: ['Sur mesure', 'Maîtrise budgétaire', 'Anti-arrêt de chantier'],
  },
]
