export interface ReassuranceItem {
  id: string
  title: string
  description: string
}

/**
 * Messages de réassurance — entrée par besoin, anti-arrêt de chantier,
 * devis sans friction. Ton familial & indépendant (pas de mono-marque).
 */
export const reassuranceItems: ReassuranceItem[] = [
  {
    id: 'independant',
    title: 'Indépendant & multimarque',
    description:
      'Entreprise locale basée à Serres-Castet. Parc de 111 véhicules en transition vers le multimarque, pour coller à votre besoin — pas à une enseigne.',
  },
  {
    id: 'anti-arret',
    title: 'Anti-arrêt de chantier',
    description:
      'Un véhicule à l’arrêt, c’est une équipe à l’arrêt. Nous priorisons la disponibilité et la réactivité sur la zone Pau / Serres-Castet.',
  },
  {
    id: 'devis',
    title: 'Devis sans friction',
    description:
      'Décrivez votre besoin (famille, équipements, durée) : nous revenons vers vous rapidement avec une proposition claire.',
  },
  {
    id: 'a-la-carte',
    title: 'Options à la carte',
    description:
      'Hayon, double hayon, hydraulique ; garanties, entretien, pneus et assistance : modulables selon votre demande.',
  },
]
