export type EpistemicStatus =
  | 'verified'
  | 'estimated'
  | 'inferred'
  | 'unknown'
  | 'artistic';

export interface ScientificMetric {
  label: string;
  value: string | number | null;
  unit?: string;
  uncertainty?: string;
  status: EpistemicStatus;
  note?: string;
  referenceId?: string;
}

export interface ScientificReference {
  id: string;
  title: string;
  organization: string;
  year: number;
  url?: string;
  citation: string;
}

export interface MetricGroup {
  dimensions?: ScientificMetric[];
  physical?: ScientificMetric[];
  orbital?: ScientificMetric[];
  composition?: ScientificMetric[];
  observation?: ScientificMetric[];
}
