import { INTERIOR_BY_SLUG } from '@/data/interiors';
import type { CelestialObject } from '@/types/celestial';
import type { PlanetaryInteriorModel } from '@/types/exploration';

/**
 * Returns a bespoke curated interior cutaway model when available, or generates a
 * scientifically accurate, category-appropriate structural model with honest epistemic
 * labels (`inferred` / `unknown` / `estimated`) for ANY of the 60 celestial objects.
 */
export function getInteriorModelForObject(object: CelestialObject): PlanetaryInteriorModel {
  const curated = INTERIOR_BY_SLUG[object.slug];
  if (curated) return curated;

  const vp = object.visualProfile;
  const baseRef = object.referenceIds[0] ?? 'neburion-procedural';

  switch (object.category) {
    case 'black-hole':
      return {
        objectSlug: object.slug,
        name: object.name,
        radiusKm: 100,
        radiusUnit: 'rₛ (scaled)',
        modelSummary: `Conceptual relativistic radial profile for ${object.name}. ${object.structureDescription}`,
        uncertaintyNote: 'Classical general relativity breaks down near r = 0; inner core physics remains unknown without quantum gravity.',
        referenceId: baseRef,
        layers: [
          {
            id: `${object.slug}-sing`,
            name: 'Unknown Quantum Core (r → 0)',
            innerRadiusFraction: 0,
            outerRadiusFraction: 0.16,
            depthRangeKm: 'r → 0 (unknown)',
            composition: 'Unknown extreme spacetime state',
            state: 'Unknown',
            temperatureRange: 'Unknown',
            pressureRange: 'Unknown',
            color: '#020617',
            description: 'General relativity predicts infinite density here; quantum gravity effects likely replace the classical singularity.',
            status: 'unknown',
          },
          {
            id: `${object.slug}-eh`,
            name: 'Event Horizon (1.0 rₛ)',
            innerRadiusFraction: 0.16,
            outerRadiusFraction: 0.4,
            depthRangeKm: '0 – 1.0 rₛ',
            composition: 'One-way causal spacetime boundary',
            state: 'Relativistic / Spacetime',
            temperatureRange: 'Hawking negligible',
            pressureRange: 'Vacuum',
            color: '#1e1b4b',
            description: 'Point of no return where escape velocity reaches the speed of light c.',
            status: 'inferred',
          },
          {
            id: `${object.slug}-ps`,
            name: 'Photon Sphere (1.5 rₛ)',
            innerRadiusFraction: 0.4,
            outerRadiusFraction: 0.64,
            depthRangeKm: '1.0 – 1.5 rₛ',
            composition: 'Curved null geodesics',
            state: 'Relativistic / Spacetime',
            temperatureRange: 'Radiative flux',
            pressureRange: 'Magnetic stress',
            color: vp.primaryColor,
            description: 'Unstable light-ring region where photons can orbit the black hole shadow.',
            status: 'inferred',
          },
          {
            id: `${object.slug}-disk`,
            name: 'ISCO & Accretion Flow',
            innerRadiusFraction: 0.64,
            outerRadiusFraction: 1,
            depthRangeKm: '1.5 – 3.0+ rₛ',
            composition: 'Superheated magnetized plasma',
            state: 'Plasma',
            temperatureRange: object.metrics.temperature?.value ? `${object.metrics.temperature.value} ${object.metrics.temperature.unit ?? ''}` : 'Relativistic (>10⁷ K)',
            pressureRange: 'Low density, high B-field',
            color: vp.secondaryColor,
            description: 'Innermost stable circular orbit and luminous relativistic plasma flow.',
            status: 'inferred',
          },
        ],
      };

    case 'star':
      return {
        objectSlug: object.slug,
        name: object.name,
        radiusKm: vp.radiusKm ?? 700000,
        radiusUnit: vp.radiusKm ? 'km' : 'R★ (scaled)',
        modelSummary: `Stellar interior model for ${object.name}. ${object.structureDescription}`,
        uncertaintyNote: 'Internal shell boundaries are inferred from stellar evolution equations, spectroscopy, and surface luminosity rather than direct imaging.',
        referenceId: baseRef,
        layers: [
          {
            id: `${object.slug}-core`,
            name: 'Nuclear Core',
            innerRadiusFraction: 0,
            outerRadiusFraction: 0.28,
            depthRangeKm: '0.00 – 0.28 R★',
            composition: 'Dense fusing hydrogen / helium plasma',
            state: 'Plasma',
            temperatureRange: '>10⁷ K (inferred)',
            pressureRange: 'Extreme',
            color: '#fffbeb',
            description: 'Central energy-generating core maintaining hydrostatic equilibrium.',
            status: 'inferred',
          },
          {
            id: `${object.slug}-rad`,
            name: 'Radiative / Intermediate Zone',
            innerRadiusFraction: 0.28,
            outerRadiusFraction: 0.72,
            depthRangeKm: '0.28 – 0.72 R★',
            composition: 'Fully ionized stellar plasma',
            state: 'Plasma',
            temperatureRange: '10⁵ – 10⁷ K',
            pressureRange: 'Very high',
            color: vp.accentColor,
            description: 'Transports energy outward via photon diffusion or convective overturning.',
            status: 'inferred',
          },
          {
            id: `${object.slug}-env`,
            name: 'Outer Envelope & Photosphere',
            innerRadiusFraction: 0.72,
            outerRadiusFraction: 1,
            depthRangeKm: '0.72 – 1.00 R★',
            composition: 'Turbulent H / He stellar atmosphere',
            state: 'Plasma',
            temperatureRange: object.metrics.temperature?.value ? `${object.metrics.temperature.value} ${object.metrics.temperature.unit ?? 'K'}` : 'Varies by class',
            pressureRange: 'Low optical boundary',
            color: vp.primaryColor,
            description: 'Visible radiating surface shaped by convection and magnetic activity.',
            status: 'estimated',
          },
        ],
      };

    case 'nebula':
      return {
        objectSlug: object.slug,
        name: object.name,
        radiusKm: 10,
        radiusUnit: 'ly (scaled)',
        modelSummary: `Idealized radial ionization profile for ${object.name}. ${object.structureDescription}`,
        uncertaintyNote: 'Actual nebulae possess complex 3D filamentary shapes; shown here as a schematic shell cutaway.',
        referenceId: baseRef,
        layers: [
          {
            id: `${object.slug}-src`,
            name: 'Central Power Source',
            innerRadiusFraction: 0,
            outerRadiusFraction: 0.2,
            depthRangeKm: 'Inner cavity core',
            composition: vp.nebulaType === 'supernova-remnant' ? 'Pulsar / neutron star wind' : 'Hot UV ionizing star(s)',
            state: 'Plasma',
            temperatureRange: '>30,000 K',
            pressureRange: 'Radiation dominated',
            color: '#f8fafc',
            description: 'Central star cluster or compact remnant energizing the expanding gas.',
            status: 'estimated',
          },
          {
            id: `${object.slug}-inner`,
            name: 'High-Ionization Inner Shell',
            innerRadiusFraction: 0.2,
            outerRadiusFraction: 0.62,
            depthRangeKm: 'Mid cavity shell',
            composition: 'Doubly ionized oxygen / synchrotron plasma',
            state: 'Ionized Gas',
            temperatureRange: '~10,000 K',
            pressureRange: 'Ultra-low',
            color: vp.primaryColor,
            description: 'Swept-out hot interior illuminated by intense UV or relativistic particles.',
            status: 'estimated',
          },
          {
            id: `${object.slug}-outer`,
            name: 'Outer Filamentary Shell & Dust',
            innerRadiusFraction: 0.62,
            outerRadiusFraction: 1,
            depthRangeKm: 'Outer boundary',
            composition: object.metrics.composition?.value ? String(object.metrics.composition.value) : 'Hydrogen, helium & cosmic dust',
            state: 'Ionized Gas',
            temperatureRange: '20 – 8,000 K',
            pressureRange: 'Shocked thin gas',
            color: vp.secondaryColor,
            description: 'Cooler recombining filaments enriched with heavy elements.',
            status: 'inferred',
          },
        ],
      };

    case 'galaxy':
    case 'large-scale-structure':
      return {
        objectSlug: object.slug,
        name: object.name,
        radiusKm: 50000,
        radiusUnit: 'ly (scaled)',
        modelSummary: `Conceptual radial structure for ${object.name}. ${object.structureDescription}`,
        uncertaintyNote: 'Dark-matter halo extent and mass distribution remain inferred from velocity dispersions and gravitational lensing.',
        referenceId: baseRef,
        layers: [
          {
            id: `${object.slug}-core`,
            name: object.category === 'galaxy' ? 'Galactic Core / Nucleus' : 'Gravitational Basin Center',
            innerRadiusFraction: 0,
            outerRadiusFraction: 0.2,
            depthRangeKm: 'Inner hub',
            composition: object.category === 'galaxy' ? 'Supermassive black hole & dense stars' : 'Rich galaxy clusters & attractor core',
            state: 'Relativistic / Spacetime',
            temperatureRange: 'Hot plasma + stars',
            pressureRange: 'Deep gravity well',
            color: '#fef08a',
            description: 'High-density central region governing local dynamical flows.',
            status: 'estimated',
          },
          {
            id: `${object.slug}-mid`,
            name: object.category === 'galaxy' ? 'Stellar Disk & Arms' : 'Filamentary Web Network',
            innerRadiusFraction: 0.2,
            outerRadiusFraction: 0.68,
            depthRangeKm: 'Intermediate span',
            composition: object.category === 'galaxy' ? 'Stars, molecular gas & dust lanes' : 'Interconnected galaxy groups & filaments',
            state: 'Ionized Gas',
            temperatureRange: 'Multi-phase ISM/IGM',
            pressureRange: 'Low',
            color: vp.primaryColor,
            description: 'Visible luminous structure tracing baryon distribution.',
            status: 'estimated',
          },
          {
            id: `${object.slug}-halo`,
            name: 'Dark-Matter Halo',
            innerRadiusFraction: 0.68,
            outerRadiusFraction: 1,
            depthRangeKm: 'Extended outer halo',
            composition: 'Non-baryonic dark matter + faint gas',
            state: 'Dark Matter / Halo',
            temperatureRange: 'Collisionless',
            pressureRange: 'Gravitational scaffold',
            color: vp.accentColor,
            description: 'Dominant unseen mass component binding galaxies and clusters.',
            status: 'inferred',
          },
        ],
      };

    case 'mission':
      return {
        objectSlug: object.slug,
        name: object.name,
        radiusKm: 5,
        radiusUnit: 'm (schematic)',
        modelSummary: `Nested functional cutaway of ${object.name}. ${object.structureDescription}`,
        uncertaintyNote: 'Actual spacecraft uses trusses, panels, and booms rather than spherical shells; layers represent functional hierarchy.',
        referenceId: baseRef,
        layers: [
          {
            id: `${object.slug}-avionics`,
            name: 'Flight Computer & Avionics',
            innerRadiusFraction: 0,
            outerRadiusFraction: 0.36,
            depthRangeKm: 'Core electronics vault',
            composition: 'Radiation-hardened processors & science bus',
            state: 'Hardware Subsystem',
            temperatureRange: '~260 – 300 K',
            pressureRange: 'Thermalized core',
            color: vp.accentColor,
            description: 'Coordinates navigation, telemetry, and scientific instrument sequencing.',
            status: 'verified',
          },
          {
            id: `${object.slug}-power`,
            name: 'Power, Propulsion & Chassis',
            innerRadiusFraction: 0.36,
            outerRadiusFraction: 0.72,
            depthRangeKm: 'Main spacecraft structure',
            composition: 'RTG / solar power, propellant & aluminum frame',
            state: 'Hardware Subsystem',
            temperatureRange: 'Regulated',
            pressureRange: 'Vacuum exterior',
            color: vp.secondaryColor,
            description: 'Supplies electrical energy and station-keeping thrust for the mission.',
            status: 'verified',
          },
          {
            id: `${object.slug}-shield`,
            name: 'Outer Shield, Optics & Comms',
            innerRadiusFraction: 0.72,
            outerRadiusFraction: 1,
            depthRangeKm: 'Exterior envelope',
            composition: 'Thermal blankets, mirrors, antennas & science booms',
            state: 'Hardware Subsystem',
            temperatureRange: 'Extreme space environment',
            pressureRange: 'Vacuum',
            color: vp.primaryColor,
            description: 'Interfaces directly with space radiation, targets, and Earth communications.',
            status: 'verified',
          },
        ],
      };

    case 'exoplanet': {
      const isGas = vp.surfaceStyle === 'exoplanet-gas';
      return {
        objectSlug: object.slug,
        name: object.name,
        radiusKm: vp.radiusKm ?? (isGas ? 78000 : 6500),
        radiusUnit: 'km (est.)',
        modelSummary: `Hypothetical internal model for ${object.name}. ${object.structureDescription}`,
        uncertaintyNote: 'No direct seismology or close-up imaging exists for this exoplanet; layers are inferred solely from mass/radius constraints.',
        referenceId: baseRef,
        layers: isGas
          ? [
              { id: `${object.slug}-core`, name: 'Inferred Heavy-Element Core', innerRadiusFraction: 0, outerRadiusFraction: 0.3, depthRangeKm: 'Inner ~30% radius', composition: 'High-pressure rock & ices', state: 'Supercritical', temperatureRange: '>15,000 K (est.)', pressureRange: '>1,000 GPa', color: '#94a3b8', description: 'Modeled core enriched in heavy elements.', status: 'inferred' },
              { id: `${object.slug}-metal`, name: 'Metallic H / He Layer', innerRadiusFraction: 0.3, outerRadiusFraction: 0.75, depthRangeKm: 'Mid envelope', composition: 'Pressure-ionized H + He', state: 'Degenerate / Metallic', temperatureRange: '~5,000 – 15,000 K', pressureRange: '100 – 1,000 GPa', color: vp.secondaryColor, description: 'Predicted electrically conductive zone powering magnetospheric protection.', status: 'inferred' },
              { id: `${object.slug}-atmo`, name: 'Irradiated Gas Envelope', innerRadiusFraction: 0.75, outerRadiusFraction: 1, depthRangeKm: 'Outer cloud layers', composition: 'H₂, He, exotic high-temp hazes', state: 'Supercritical', temperatureRange: object.metrics.temperature?.value ? `${object.metrics.temperature.value} K eq.` : '~1,200 K', pressureRange: '0.0001 – 100 GPa', color: vp.primaryColor, description: 'Strongly shaped by intense close-in stellar irradiation.', status: 'artistic' },
            ]
          : [
              { id: `${object.slug}-core`, name: 'Candidate Iron Core', innerRadiusFraction: 0, outerRadiusFraction: 0.48, depthRangeKm: 'Unknown exact radius', composition: 'Metallic Fe–Ni alloy (modeled)', state: 'Unknown', temperatureRange: 'Unmeasured', pressureRange: 'Unmeasured', color: '#f97316', description: 'Inferred assuming Earth-like rock/iron differentiation.', status: 'inferred' },
              { id: `${object.slug}-mantle`, name: 'Silicate Mantle', innerRadiusFraction: 0.48, outerRadiusFraction: 0.94, depthRangeKm: 'Unknown exact depth', composition: 'High-pressure silicate rock', state: 'Solid', temperatureRange: 'Unmeasured', pressureRange: 'Unmeasured', color: vp.secondaryColor, description: 'Assumed rocky mantle dominating planetary volume.', status: 'inferred' },
              { id: `${object.slug}-crust`, name: 'Surface & Atmosphere', innerRadiusFraction: 0.94, outerRadiusFraction: 1, depthRangeKm: 'Outer boundary', composition: 'Unknown crustal & volatile state', state: 'Unknown', temperatureRange: object.metrics.temperature?.value ? `${object.metrics.temperature.value} K eq.` : 'Unknown', pressureRange: 'Unknown', color: vp.primaryColor, description: 'Direct atmospheric composition remains under active observational study.', status: 'unknown' },
            ],
      };
    }

    case 'small-body':
      return {
        objectSlug: object.slug,
        name: object.name,
        radiusKm: vp.radiusKm ?? 10,
        radiusUnit: 'km (scaled)',
        modelSummary: `Internal structural model for ${object.name}. ${object.structureDescription}`,
        uncertaintyNote: 'Small-body interiors are commonly porous rubble piles or volatile-rich icy mixtures with uncertain exact layering.',
        referenceId: baseRef,
        layers: [
          {
            id: `${object.slug}-core`,
            name: 'Deep Interior Matrix',
            innerRadiusFraction: 0,
            outerRadiusFraction: 0.65,
            depthRangeKm: 'Central interior',
            composition: object.metrics.composition?.value ? String(object.metrics.composition.value) : 'Silicate rock / water & volatile ices / porous voids',
            state: 'Solid',
            temperatureRange: 'Cryogenic',
            pressureRange: 'Very low',
            color: vp.secondaryColor,
            description: 'Preserves primordial Solar System planetesimal material.',
            status: 'inferred',
          },
          {
            id: `${object.slug}-regolith`,
            name: 'Fractured Regolith / Crust',
            innerRadiusFraction: 0.65,
            outerRadiusFraction: 1,
            depthRangeKm: 'Outer shell',
            composition: 'Dust, boulders, space-weathered crust',
            state: 'Solid',
            temperatureRange: 'Varies sharply with solar distance',
            pressureRange: 'Near-zero',
            color: vp.primaryColor,
            description: 'Shaped by impacts, thermal cycling, and microgravity.',
            status: 'estimated',
          },
        ],
      };

    case 'planet':
    case 'dwarf-planet':
    case 'moon':
    default:
      return {
        objectSlug: object.slug,
        name: object.name,
        radiusKm: vp.radiusKm ?? 1200,
        radiusUnit: 'km',
        modelSummary: `Differentiated interior model for ${object.name}. ${object.structureDescription}`,
        uncertaintyNote: 'Layer thicknesses are inferred from bulk density, spectroscopy, and gravitational modeling; direct seismic data is not yet available.',
        referenceId: baseRef,
        layers: [
          {
            id: `${object.slug}-core`,
            name: 'Dense Rocky / Metallic Core',
            innerRadiusFraction: 0,
            outerRadiusFraction: 0.45,
            depthRangeKm: 'Inner ~45% radius',
            composition: 'Silicate rock & iron-rich minerals',
            state: 'Solid',
            temperatureRange: 'Internal heat estimated',
            pressureRange: 'Moderate',
            color: '#78716c',
            description: 'High-density central core inferred from bulk mass and radius.',
            status: 'inferred',
          },
          {
            id: `${object.slug}-mantle`,
            name: 'Ice / Silicate Mantle',
            innerRadiusFraction: 0.45,
            outerRadiusFraction: 0.9,
            depthRangeKm: '45% – 90% radius',
            composition: 'Water ice / hydrated minerals or rocky silicates',
            state: 'Solid',
            temperatureRange: 'Cryogenic to warm',
            pressureRange: 'Low – moderate',
            color: vp.secondaryColor,
            description: 'Intermediate mantle layer possibly harboring localized brines or ice polymorphs.',
            status: 'inferred',
          },
          {
            id: `${object.slug}-crust`,
            name: 'Outer Surface Crust',
            innerRadiusFraction: 0.9,
            outerRadiusFraction: 1,
            depthRangeKm: 'Outer ~10% radius',
            composition: object.metrics.composition?.value ? String(object.metrics.composition.value) : 'Cratered rock & surface ices',
            state: 'Solid',
            temperatureRange: object.metrics.temperature?.value ? `${object.metrics.temperature.value} ${object.metrics.temperature.unit ?? 'K'}` : 'Cold',
            pressureRange: 'Low surface pressure',
            color: vp.primaryColor,
            description: 'Observed outer shell bearing impact craters, ridges, or frost deposits.',
            status: 'estimated',
          },
        ],
      };
  }
}
