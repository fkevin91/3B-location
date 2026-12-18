/**
 * Configuration centrale du site vitrine 3B Location.
 * Remplacer les chemins d’images ici (ou dans fleetFamilies.ts) pour brancher
 * les photos de parc réelles sans toucher aux composants.
 */
export const siteConfig = {
  brand: {
    name: '3B Location',
    legalName: '3B Location',
    domain: '3blocation.fr',
    tagline: 'Location de véhicules industriels à Serres-Castet / Pau',
    description:
      'Parc de 111 véhicules en transition multimarque : tracteurs routiers, porteurs et semi-remorques. Location courte, moyenne et longue durée sur la zone Pau / Serres-Castet (64).',
  },
  location: {
    city: 'Serres-Castet',
    area: 'Pau',
    department: '64',
    region: 'Nouvelle-Aquitaine',
    zoneLabel: 'Pau / Serres-Castet',
  },
  contact: {
    /** À confirmer avec le client — utilisé pour le tel: cliquable du header. */
    phoneDisplay: '05 XX XX XX XX',
    phoneHref: 'tel:+33500000000',
    email: 'contact@3blocation.fr',
    addressLine: 'Serres-Castet (64)',
  },
  fleet: {
    vehicleCount: 111,
    positioning: 'multimarque',
  },
  assets: {
    logo: {
      src: '/images/logo-3b-location.svg',
      /** Version bitmap fournie par le client (fallback / OG). */
      rasterSrc: '/images/logo-3b-location.png',
      alt: '3B Location - Spécialiste de la location de véhicules industriels à Serres-Castet',
    },
    hero: {
      src: '/images/hero-tracteur.jpg',
      alt: 'Tracteur routier 3B Location en circulation — parc de location industrielle Serres-Castet / Pau',
      fallbackClass: 'bg-brand-anthracite',
    },
    equipmentHighlight: {
      src: '/images/equipement-hayon.jpg',
      alt: 'Équipement hayon et hydraulique sur véhicule industriel du parc 3B Location',
      fallbackClass: 'bg-neutral-200',
    },
  },
  colors: {
    anthracite: '#1E242B',
    safetyOrange: '#E85D04',
  },
  /**
   * Rubrique occasion / vente : non exposée pour l’instant.
   * L’architecture (routes, data) pourra l’activer plus tard.
   */
  features: {
    occasionEnabled: false,
  },
} as const

export type SiteConfig = typeof siteConfig
