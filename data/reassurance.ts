export interface ReassuranceItem {
  id: string
  title: string
  description: string
}

export const reassuranceItems: ReassuranceItem[] = [
  {
    id: 'parc',
    title: '111 véhicules disponibles',
    description: 'Parc entretenu & prêt à rouler',
  },
  {
    id: 'locale',
    title: 'Entreprise familiale & locale',
    description: 'Depuis 2004 à Serres-Castet',
  },
  {
    id: 'surmesure',
    title: 'Réactivité & sur-mesure',
    description: 'Contrats modulables selon vos besoins',
  },
]
