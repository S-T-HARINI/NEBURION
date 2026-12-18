import { z } from 'zod';

export const KeplerianElementsSchema = z.object({
  a: z.number().positive(),
  aDot: z.number(),
  e: z.number().min(0).max(1.5),
  eDot: z.number(),
  i: z.number(),
  iDot: z.number(),
  L: z.number(),
  LDot: z.number(),
  longPeri: z.number(),
  longPeriDot: z.number(),
  longNode: z.number(),
  longNodeDot: z.number(),
  epochJD: z.number().positive(),
  orbitalPeriodDays: z.number().positive(),
  rotationPeriodHours: z.number(),
  axialTiltDeg: z.number(),
  parentId: z.string().optional(),
  isRetrograde: z.boolean().optional(),
  isPlanetocentric: z.boolean().optional(),
  displayOrbitRadius: z.number().positive().optional(),
});
