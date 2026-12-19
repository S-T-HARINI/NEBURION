import type { EpistemicStatus } from './scientific';

export interface ExplorationJourneyStop {
  slug: string;
  caption: string;
  focusNote: string;
}

export interface ExplorationJourney {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  themeColor: string;
  estimatedMinutes: number;
  stops: ExplorationJourneyStop[];
}

export interface TimelineEvent {
  id: string;
  epochLabel: string;
  timeAgoLabel: string;
  yearsSinceBigBang: number;
  redshiftLabel?: string;
  temperatureLabel?: string;
  title: string;
  summary: string;
  details: string;
  status: EpistemicStatus;
  relatedSlugs: string[];
  referenceId: string;
  accentColor: string;
}

export type InteriorLayerState =
  | 'Solid'
  | 'Liquid'
  | 'Plasma'
  | 'Supercritical'
  | 'Degenerate / Metallic'
  | 'Ionized Gas'
  | 'Relativistic / Spacetime'
  | 'Dark Matter / Halo'
  | 'Hardware Subsystem'
  | 'Unknown';

export interface InteriorLayer {
  id: string;
  name: string;
  outerRadiusFraction: number;
  innerRadiusFraction: number;
  depthRangeKm: string;
  composition: string;
  state: InteriorLayerState;
  temperatureRange: string;
  pressureRange: string;
  color: string;
  accentColor?: string;
  description: string;
  status: EpistemicStatus;
}

export interface PlanetaryInteriorModel {
  objectSlug: string;
  name: string;
  radiusKm: number;
  radiusUnit?: string;
  modelSummary: string;
  uncertaintyNote: string;
  referenceId: string;
  layers: InteriorLayer[];
}
