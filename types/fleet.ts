/** Identifiants des grandes familles du parc (pas de fiches unitaires). */
export type FleetFamilyId = 'tracteurs' | 'porteurs' | 'semi-remorques'

/** Équipements clés proposés en option sur le parc. */
export type FleetEquipmentId = 'hayon' | 'double-hayon' | 'hydraulique'

export interface FleetImageAsset {
  /** Chemin public, ex. `/images/famille-porteur.jpg` */
  src: string
  /** Texte alternatif explicite (SEO + accessibilité). */
  alt: string
  /**
   * Fallback CSS discret si l’image est absente ou en cours de remplacement
   * (jamais de marquage mono-marque).
   */
  fallbackClass?: string
  /** Cadrage CSS `object-position`, ex. `70% center`. */
  position?: string
}

export interface FleetFamily {
  id: FleetFamilyId
  label: string
  shortLabel: string
  description: string
  image: FleetImageAsset
  equipmentHints: FleetEquipmentId[]
}

export interface FleetEquipment {
  id: FleetEquipmentId
  label: string
  description: string
  image?: FleetImageAsset
}
