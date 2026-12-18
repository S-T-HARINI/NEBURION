import { z } from 'zod';

export const EpistemicStatusSchema = z.enum([
  'verified',
  'estimated',
  'inferred',
  'unknown',
  'artistic',
]);

export const ScientificMetricSchema = z.object({
  label: z.string().min(1),
  value: z.union([z.string(), z.number(), z.null()]),
  unit: z.string().optional(),
  uncertainty: z.string().optional(),
  status: EpistemicStatusSchema,
  note: z.string().optional(),
  referenceId: z.string().optional(),
});

export const ScientificReferenceSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  organization: z.string().min(1),
  year: z.number().int().min(1600).max(2100),
  url: z.string().url().optional(),
  citation: z.string().min(1),
});
