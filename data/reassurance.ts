export interface ReassuranceItem {
  id: string
  title: string
  description: string
}

export const reassuranceItems: ReassuranceItem[] = [
  {
    id: 'proximite',
    title: 'Proximité',
    description:
      'Basés RN 134, ZA du Pont-Long à Serres-Castet. Vous pouvez nous joindre et venir voir le parc.',
  },
  {
    id: 'reactivite',
    title: 'Réactivité',
    description:
      'Un véhicule à l’arrêt, c’est une équipe à l’arrêt. On traite d’abord l’urgence, puis le devis.',
  },
  {
    id: 'confiance',
    title: 'Confiance',
    description:
      'Location de poids lourds depuis 2004. Courte, moyenne ou longue durée, avec options à la carte.',
  },
  {
    id: 'equipements',
    title: 'Équipements utiles',
    description:
      'Hayon, double hayon, hydraulique : on part de votre usage, pas d’une fiche catalogue.',
  },
]
