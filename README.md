# NEBURION — Beyond What We Know

> An immersive, scientifically grounded 3D digital universe and astrophysics observatory built with Next.js, TypeScript, Tailwind CSS v4, Three.js / React Three Fiber, Drei, Zustand, Framer Motion, Zod, Recharts, and Vitest.

## Highlights

- **Immersive 3D Cosmic Explorer (`/` & `/explore`)** — Navigate 60 interconnected destinations spanning the Solar System, nearby stars, exoplanets, nebulae, black holes, galaxies, missions, and the cosmic web, complete with guided exploration journeys.
- **Solar System Simulator (`/solar-system`)** — Live J2000.0 Keplerian ephemeris positions (Standish 1992 / JPL), planetary moons, playback speed & date controls, orbit/label toggles, selectable scale compression modes, and explicit scale disclaimers.
- **Celestial Catalogue (`/catalogue`)** — Instant search, multi-category filtering across 11 astronomical classes, sorting, and curated multi-stop journeys.
- **Celestial Specimen Viewer (`/object/[slug]`)** — Studio-lit interactive 3D specimen viewports with epistemic certainty labels (`verified`, `estimated`, `inferred`, `unknown`, `artistic`), tabbed dossiers (Overview, Structure, Motion, Scientific Properties, Related Objects, Citations), and deep links.
- **Scientific Labs (`/labs`)**:
  - **Planetary Interior Explorer (`/labs/interiors`)** — Interactive 3D cutaways of Earth, Mars, Moon, Jupiter, Saturn, Europa, and the Sun.
  - **Stellar Evolution Lab (`/labs/stellar-evolution`)** — Mass slider ($0.1$–$40 M_\odot$), evolutionary scrubber, live 3D morphing star/remnant, and Recharts Hertzsprung–Russell diagram.
  - **Cosmic Physics Lab (`/labs/physics`)** — Velocity Verlet orbital sandbox, Sun–Moon–Earth eclipses, tidal forces & Roche limits, and Schwarzschild black hole gravitational lensing.
- **Cosmic Timeline (`/timeline`)** — 12 major epochs across 13.787 billion years (Planck 2018 baseline) linked directly to catalogue specimens.
- **Mission Explorer (`/missions`)** — Interactive 3D spacecraft models, discoveries, and verified mission timelines.
- **Methodology & Citations (`/methodology`)** — Transparent physical model equations, assumptions, limitations, and NASA/JPL/ESA/IAU/EHT reference registry.

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Scripts

```bash
npm run dev        # Start development server
npm run build      # Build production bundle
npm run start      # Run production server
npm run typecheck  # Run strict TypeScript check (tsc --noEmit)
npm run lint       # Run ESLint
npm run test       # Run Vitest unit & scientific integrity tests
```

## Documentation

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- [docs/SCIENTIFIC_MODELS.md](docs/SCIENTIFIC_MODELS.md)
- [docs/REFERENCES.md](docs/REFERENCES.md)
