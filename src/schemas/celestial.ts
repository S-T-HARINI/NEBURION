import { z } from 'zod';
import { KeplerianElementsSchema } from './orbital';
import { EpistemicStatusSchema, ScientificMetricSchema } from './scientific';

export const CelestialCategorySchema = z.enum([
  'star',
  'planet',
  'dwarf-planet',
  'moon',
  'exoplanet',
  'black-hole',
  'nebula',
  'galaxy',
  'large-scale-structure',
  'small-body',
  'mission',
]);

export const CosmicRegionSchema = z.enum([
  'solar-system',
  'nearby-stars',
  'milky-way',
  'extragalactic',
  'cosmic-web',
]);

export const RendererTypeSchema = z.enum([
  'planet',
  'star',
  'black-hole',
  'nebula',
  'galaxy',
  'small-body',
  'spacecraft',
]);

export const SurfaceStyleSchema = z.enum([
  'rocky-cratered',
  'venus-cloud',
  'earth',
  'mars',
  'jupiter',
  'saturn',
  'uranus',
  'neptune',
  'ice-cracked',
  'pluto',
  'titan',
  'io',
  'exoplanet-terrestrial',
  'exoplanet-gas',
  'exoplanet-lava',
]);

export const VisualProfileSchema = z.object({
  rendererType: RendererTypeSchema,
  primaryColor: z.string().min(4),
  secondaryColor: z.string().min(4),
  accentColor: z.string().min(4),
  surfaceStyle: SurfaceStyleSchema.optional(),
  hasRings: z.boolean().optional(),
  ringColors: z.tuple([z.string(), z.string(), z.string()]).optional(),
  ringInnerFactor: z.number().positive().optional(),
  ringOuterFactor: z.number().positive().optional(),
  hasAtmosphere: z.boolean().optional(),
  atmosphereColor: z.string().optional(),
  atmosphereOpacity: z.number().min(0).max(1).optional(),
  hasClouds: z.boolean().optional(),
  radiusScale: z.number().positive(),
  radiusKm: z.number().positive().optional(),
  spectralClass: z.string().optional(),
  galaxyType: z.enum(['spiral', 'barred-spiral', 'elliptical', 'irregular', 'web']).optional(),
  nebulaType: z.enum(['emission', 'planetary', 'supernova-remnant']).optional(),
  spacecraftType: z.enum(['probe', 'telescope', 'orbiter', 'rover', 'solar-probe']).optional(),
  isArtisticRepresentation: z.boolean(),
  representationNote: z.string().min(10),
});

export const MissionMilestoneSchema = z.object({
  date: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  status: EpistemicStatusSchema,
});

export const MissionDataSchema = z.object({
  agency: z.string().min(1),
  launchDate: z.string().min(1),
  status: z.enum(['Active', 'Extended Mission', 'Completed', 'En Route']),
  destination: z.string().min(1),
  missionType: z.string().min(1),
  distanceNote: z.string().optional(),
  discoveries: z.array(z.string().min(1)).min(1),
  milestones: z.array(MissionMilestoneSchema).min(1),
});

export const CelestialMetricsSchema = z.object({
  diameter: ScientificMetricSchema.optional(),
  mass: ScientificMetricSchema.optional(),
  temperature: ScientificMetricSchema.optional(),
  gravity: ScientificMetricSchema.optional(),
  composition: ScientificMetricSchema.optional(),
  rotation: ScientificMetricSchema.optional(),
  orbitalPeriod: ScientificMetricSchema.optional(),
  semiMajorAxis: ScientificMetricSchema.optional(),
  eccentricity: ScientificMetricSchema.optional(),
  distanceFromEarth: ScientificMetricSchema.optional(),
  luminosity: ScientificMetricSchema.optional(),
  spectralType: ScientificMetricSchema.optional(),
  age: ScientificMetricSchema.optional(),
  extra: z.array(ScientificMetricSchema).optional(),
});

export const CelestialObjectSchema = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  designation: z.string().optional(),
  subtitle: z.string().min(1),
  category: CelestialCategorySchema,
  region: CosmicRegionSchema,
  summary: z.string().min(20),
  overview: z.string().min(30),
  structureDescription: z.string().min(20),
  motionDescription: z.string().min(20),
  featured: z.boolean(),
  explorerPosition: z.tuple([z.number(), z.number(), z.number()]),
  metrics: CelestialMetricsSchema,
  orbitalElements: KeplerianElementsSchema.optional(),
  visualProfile: VisualProfileSchema,
  relatedIds: z.array(z.string()),
  referenceIds: z.array(z.string()).min(1),
  tags: z.array(z.string()),
  missionData: MissionDataSchema.optional(),
});
