import { OBJECT_BY_ID, OBJECT_BY_SLUG, SCIENTIFIC_REFERENCES } from '@/data';
import type { CelestialObject } from '@/types/celestial';
import type { ScientificReference } from '@/types/scientific';

export function getRelatedObjects(obj: CelestialObject): CelestialObject[] {
  return obj.relatedIds
    .map((id) => OBJECT_BY_ID[id])
    .filter((entry): entry is CelestialObject => Boolean(entry));
}

export function getObjectReferences(obj: CelestialObject): ScientificReference[] {
  return obj.referenceIds
    .map((id) => SCIENTIFIC_REFERENCES[id])
    .filter((ref): ref is ScientificReference => Boolean(ref));
}

export function getObjectBySlugSafe(slug: string): CelestialObject | undefined {
  return OBJECT_BY_SLUG[slug];
}
