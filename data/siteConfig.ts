/**
 * Configuration centrale du site vitrine 3B Location.
 * Remplacer les chemins d’images ici (ou dans fleetFamilies.ts) pour brancher
 * de nouvelles photos de parc sans toucher aux composants.
 */
export const siteConfig = {
  brand: {
    name: '3B Location',
    legalName: '3B LOCATION',
    legalForm: 'SAS',
    domain: '3blocation.fr',
    tagline: 'Spécialiste de la location de poids lourds.',
    accroche:
      'Des solutions de location adaptées aux besoins des professionnels du transport. Proximité, réactivité et confiance : roulons ensemble vers vos projets !',
    description:
      '3B Location, spécialiste de la location de poids lourds à Serres-Castet / Pau. Solutions adaptées aux professionnels du transport : proximité, réactivité et confiance.',
    facebookUrl:
      'https://www.facebook.com/people/3B-Location-Location-poids-lourds/61597669949417/',
  },
  location: {
    city: 'Serres-Castet',
    area: 'Pau',
    department: '64',
    region: 'Nouvelle-Aquitaine',
    zoneLabel: 'Pau / Serres-Castet',
    street: 'Route Nationale 134',
    district: 'ZA du Pont-Long',
    postalCode: '64121',
    addressLine: 'RN 134, ZA du Pont-Long, 64121 Serres-Castet',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=RN+134+ZA+du+Pont-Long+64121+Serres-Castet',
  },
  contact: {
    phoneDisplay: '06 65 86 38 78',
    phoneHref: 'tel:+33665863878',
    email: 'laurent.delepine@3blocation.fr',
  },
  hours: {
    summary: 'Lun–ven 8h–12h / 14h–18h',
    detail: [
      { days: 'Lundi – vendredi', value: '8h00–12h00 · 14h00–18h00' },
      { days: 'Samedi – dimanche', value: 'Fermé' },
    ],
  },
  legal: {
    siret: '451 827 000 00014',
    rcs: 'RCS Pau 451 827 000',
    capital: '8 000 €',
    since: '2004',
  },
  fleet: {
    vehicleCount: 111,
    positioning: 'multimarque',
  },
  assets: {
    logo: {
      src: '/images/logo-3b-location.png',
      rasterSrc: '/images/logo-3b-location.png',
      alt: '3B Location - Spécialiste de la location de poids lourds à Serres-Castet',
    },
    hero: {
      src: '/images/hero-benne.jpg',
      alt: 'Porteur benne 3B Location sur route, marquage 3B Location sur la cabine',
      fallbackClass: 'bg-brand-anthracite',
    },
    parc: {
      src: '/images/parc-alignement.jpg',
      alt: 'Alignement de tracteurs du parc 3B Location devant les locaux',
      fallbackClass: 'bg-neutral-200',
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
  features: {
    occasionEnabled: false,
  },
} as const

export type SiteConfig = typeof siteConfig
