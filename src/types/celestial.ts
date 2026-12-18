import type { KeplerianElements } from './orbital';
import type { EpistemicStatus, ScientificMetric } from './scientific';

export type CelestialCategory =
  | 'star'
  | 'planet'
  | 'dwarf-planet'
  | 'moon'
  | 'exoplanet'
  | 'black-hole'
  | 'nebula'
  | 'galaxy'
  | 'large-scale-structure'
  | 'small-body'
  | 'mission';

export type CosmicRegion =
  | 'solar-system'
  | 'nearby-stars'
  | 'milky-way'
  | 'extragalactic'
  | 'cosmic-web';

export type RendererType =
  | 'planet'
  | 'star'
  | 'black-hole'
  | 'nebula'
  | 'galaxy'
  | 'small-body'
  | 'spacecraft';

export type SurfaceStyle =
  | 'rocky-cratered'
  | 'venus-cloud'
  | 'earth'
  | 'mars'
  | 'jupiter'
  | 'saturn'
  | 'uranus'
  | 'neptune'
  | 'ice-cracked'
  | 'pluto'
  | 'titan'
  | 'io'
  | 'exoplanet-terrestrial'
  | 'exoplanet-gas'
  | 'exoplanet-lava';

export interface VisualProfile {
  rendererType: RendererType;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  surfaceStyle?: SurfaceStyle;
  hasRings?: boolean;
  ringColors?: [string, string, string];
  ringInnerFactor?: number;
  ringOuterFactor?: number;
  hasAtmosphere?: boolean;
  atmosphereColor?: string;
  atmosphereOpacity?: number;
  hasClouds?: boolean;
  radiusScale: number;
  radiusKm?: number;
  spectralClass?: string;
  galaxyType?: 'spiral' | 'barred-spiral' | 'elliptical' | 'irregular' | 'web';
  nebulaType?: 'emission' | 'planetary' | 'supernova-remnant';
  spacecraftType?: 'probe' | 'telescope' | 'orbiter' | 'rover' | 'solar-probe';
  isArtisticRepresentation: boolean;
  representationNote: string;
}

export interface MissionMilestone {
  date: string;
  title: string;
  description: string;
  status: EpistemicStatus;
}

export interface MissionData {
  agency: string;
  launchDate: string;
  status: 'Active' | 'Extended Mission' | 'Completed' | 'En Route';
  destination: string;
  missionType: string;
  distanceNote?: string;
  discoveries: string[];
  milestones: MissionMilestone[];
}

export interface CelestialMetrics {
  diameter?: ScientificMetric;
  mass?: ScientificMetric;
  temperature?: ScientificMetric;
  gravity?: ScientificMetric;
  composition?: ScientificMetric;
  rotation?: ScientificMetric;
  orbitalPeriod?: ScientificMetric;
  semiMajorAxis?: ScientificMetric;
  eccentricity?: ScientificMetric;
  distanceFromEarth?: ScientificMetric;
  luminosity?: ScientificMetric;
  spectralType?: ScientificMetric;
  age?: ScientificMetric;
  extra?: ScientificMetric[];
}

export interface CelestialObject {
  id: string;
  slug: string;
  name: string;
  designation?: string;
  subtitle: string;
  category: CelestialCategory;
  region: CosmicRegion;
  summary: string;
  overview: string;
  structureDescription: string;
  motionDescription: string;
  featured: boolean;
  explorerPosition: [number, number, number];
  metrics: CelestialMetrics;
  orbitalElements?: KeplerianElements;
  visualProfile: VisualProfile;
  relatedIds: string[];
  referenceIds: string[];
  tags: string[];
  missionData?: MissionData;
}
