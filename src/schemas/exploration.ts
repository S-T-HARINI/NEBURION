import { z } from 'zod';
import { EpistemicStatusSchema } from './scientific';

export const ExplorationJourneyStopSchema = z.object({
  slug: z.string().min(1),
  caption: z.string().min(1),
  focusNote: z.string().min(1),
});

export const ExplorationJourneySchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  subtitle: z.string().min(1),
  description: z.string().min(20),
  themeColor: z.string().min(4),
  estimatedMinutes: z.number().positive(),
  stops: z.array(ExplorationJourneyStopSchema).min(2),
});

export const TimelineEventSchema = z.object({
  id: z.string().min(1),
  epochLabel: z.string().min(1),
  timeAgoLabel: z.string().min(1),
  yearsSinceBigBang: z.number().min(0),
  redshiftLabel: z.string().optional(),
  temperatureLabel: z.string().optional(),
  title: z.string().min(1),
  summary: z.string().min(10),
  details: z.string().min(20),
  status: EpistemicStatusSchema,
  relatedSlugs: z.array(z.string()),
  referenceId: z.string().min(1),
  accentColor: z.string().min(4),
});

export const InteriorLayerStateSchema = z.enum([
  'Solid',
  'Liquid',
  'Plasma',
  'Supercritical',
  'Degenerate / Metallic',
  'Ionized Gas',
  'Relativistic / Spacetime',
  'Dark Matter / Halo',
  'Hardware Subsystem',
  'Unknown',
]);

export const InteriorLayerSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  outerRadiusFraction: z.number().gt(0).max(1),
  innerRadiusFraction: z.number().min(0).lt(1),
  depthRangeKm: z.string().min(1),
  composition: z.string().min(1),
  state: InteriorLayerStateSchema,
  temperatureRange: z.string().min(1),
  pressureRange: z.string().min(1),
  color: z.string().min(4),
  accentColor: z.string().optional(),
  description: z.string().min(10),
  status: EpistemicStatusSchema,
});

export const PlanetaryInteriorModelSchema = z.object({
  objectSlug: z.string().min(1),
  name: z.string().min(1),
  radiusKm: z.number().positive(),
  radiusUnit: z.string().min(1).optional(),
  modelSummary: z.string().min(20),
  uncertaintyNote: z.string().min(10),
  referenceId: z.string().min(1),
  layers: z.array(InteriorLayerSchema).min(2),
});
