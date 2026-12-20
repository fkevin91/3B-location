import catalog from './fleetCatalog.json'
import type { FleetFamilyId } from '../types/fleet'

export interface FleetFamilyCard {
  id: FleetFamilyId
  label: string
  shortLabel: string
  tags: string[]
  cue: string
  image: {
    src: string
    alt: string
    position?: string
  }
}

interface FleetCatalog {
  source: string
  families: FleetFamilyCard[]
}

const fleetCatalog = catalog as FleetCatalog

/**
 * Point d’accès unique au parc.
 * Plus tard : remplacer le JSON par une BDD ou un connecteur ERP
 * sans modifier les composants.
 */
export function listFleetFamilies(): FleetFamilyCard[] {
  return fleetCatalog.families
}

export function getFleetFamilyById(id: string): FleetFamilyCard | undefined {
  return fleetCatalog.families.find((family) => family.id === id)
}

export function listFleetFamilyOptions() {
  return fleetCatalog.families.map((family) => ({
    id: family.id,
    label: family.shortLabel,
  }))
}
