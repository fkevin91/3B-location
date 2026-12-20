import type { FleetEquipment, FleetFamily } from '../types/fleet'

/**
 * Mapping centralisé des grandes familles du parc.
 * Remplacer les `image.src` par les photos de parc réelles quand disponibles.
 * Pas de fiches unitaires ni de stock temps réel.
 */
export const fleetFamilies: FleetFamily[] = [
  {
    id: 'tracteurs',
    label: 'Tracteurs routiers',
    shortLabel: 'Tracteurs',
    description:
      'Tracteurs pour vos flux longue distance et traction de semi-remorques. Disponibles en courte, moyenne ou longue durée.',
    image: {
      src: '/images/parc-alignement.jpg',
      alt: 'Tracteurs routiers alignés — parc 3B Location Serres-Castet',
      fallbackClass: 'bg-neutral-200',
      position: 'center 62%',
    },
    equipmentHints: ['hydraulique'],
  },
  {
    id: 'porteurs',
    label: 'Porteurs',
    shortLabel: 'Porteurs',
    description:
      'Porteurs polyvalents pour la distribution et les chantiers. Options hayon, double hayon et hydraulique selon besoin.',
    image: {
      src: '/images/hero-benne.jpg',
      alt: 'Porteur benne 3B Location — famille porteurs Serres-Castet / Pau',
      fallbackClass: 'bg-neutral-200',
      position: '72% center',
    },
    equipmentHints: ['hayon', 'double-hayon', 'hydraulique'],
  },
  {
    id: 'semi-remorques',
    label: 'Semi-remorques',
    shortLabel: 'Semi-remorques',
    description:
      'Semi-remorques pour compléter votre traction. Solutions adaptées à vos volumes et à votre organisation logistique.',
    image: {
      src: '/images/famille-semi.jpg',
      alt: 'Famille semi-remorques — parc 3B Location Pau / Serres-Castet',
      fallbackClass: 'bg-neutral-200',
      position: 'center',
    },
    equipmentHints: ['hydraulique'],
  },
]

export const fleetEquipments: FleetEquipment[] = [
  {
    id: 'hayon',
    label: 'Hayon',
    description: 'Chargement et déchargement facilités, idéal distribution et livraison.',
    image: {
      src: '/images/equipement-hayon.jpg',
      alt: 'Hayon hydraulique sur véhicule industriel 3B Location',
      fallbackClass: 'bg-neutral-200',
    },
  },
  {
    id: 'double-hayon',
    label: 'Double hayon',
    description: 'Double hayon pour des opérations de manutention plus exigeantes.',
  },
  {
    id: 'hydraulique',
    label: 'Hydraulique',
    description: 'Équipements hydrauliques pour usages spécifiques et chantiers.',
    image: {
      src: '/images/equipement-hayon.jpg',
      alt: 'Équipement hydraulique du parc 3B Location',
      fallbackClass: 'bg-neutral-200',
    },
  },
]

export function getFleetFamilyById(id: string) {
  return fleetFamilies.find((family) => family.id === id)
}
