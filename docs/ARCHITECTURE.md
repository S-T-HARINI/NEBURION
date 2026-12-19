# NEBURION Architecture Guide

## Module Layout
- `src/app/` — Next.js App Router pages (`/`, `/explore`, `/solar-system`, `/catalogue`, `/object/[slug]`, `/labs/*`, `/timeline`, `/missions`, `/methodology`, `sitemap.ts`).
- `src/components/three/` — Procedural textures (`utils/`), custom GLSL shaders (`shaders/`), core R3F infrastructure (`core/`), specimen renderers (`specimens/`), primary scenes (`explorer/`, `solar-system/`), and interactive labs (`labs/`).
- `src/components/` — Glassmorphic UI primitives (`ui/`), navigation/search (`layout/`), floating observatory panels (`panels/`), and feature views (`catalogue/`, `specimen/`, `labs/`, `timeline/`, `missions/`, `methodology/`).
- `src/data/` — Authoritative reference registry, 60 modular celestial specimen files (`bodies/`), interiors, cosmic timeline, curated journeys, and spatial layout.
- `src/lib/` — Pure TypeScript physics & orbital mechanics (`physics/`), search/relations (`catalogue/`), and typed route builders (`routes.ts`).
- `src/schemas/` — Zod runtime scientific integrity schemas.
- `src/store/` — Zustand state stores (`useUniverseStore`, `useLabStore`).
- `src/hooks/` — WebGL detection, reduced-motion, keyboard shortcuts, viewport, and simulation clock hooks.
- `src/__tests__/` — Vitest unit and integrity suites.

## Adding a New Celestial Object
1. Create `src/data/bodies/<slug>.ts` exporting a `CelestialObject`.
2. Ensure every `referenceId` exists in `src/data/references.ts` and every `relatedId` points to a valid object `id`.
3. Mark unresolved/conceptual visuals with `isArtisticRepresentation: true` and a concise `representationNote`.
4. Import and append the object in `src/data/index.ts`.
5. Run `npm run test` — Zod validation, slug uniqueness, relation integrity, and static route checks run automatically.
