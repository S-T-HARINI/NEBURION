import type { PlanetaryInteriorModel } from '@/types/exploration';

export const PLANETARY_INTERIORS: PlanetaryInteriorModel[] = [
  {
    objectSlug: 'earth',
    name: 'Earth',
    radiusKm: 6371,
    modelSummary: 'Based on the Preliminary Reference Earth Model (PREM) derived from global seismic P-wave and S-wave travel times.',
    uncertaintyNote: 'Inner-core boundary chemistry and exact light-element fraction (O, S, Si) remain active areas of geophysical study.',
    referenceId: 'nasa-interior-models',
    layers: [
      { id: 'inner-core', name: 'Solid Inner Core', innerRadiusFraction: 0, outerRadiusFraction: 0.19, depthRangeKm: '5,150 – 6,371 km', composition: 'Iron–nickel alloy (minor light elements)', state: 'Solid', temperatureRange: '5,200 – 5,700 K', pressureRange: '330 – 360 GPa', color: '#fef08a', description: 'High pressure keeps iron crystalline despite extreme heat exceeding the solar photosphere.', status: 'inferred' },
      { id: 'outer-core', name: 'Liquid Outer Core', innerRadiusFraction: 0.19, outerRadiusFraction: 0.55, depthRangeKm: '2,890 – 5,150 km', composition: 'Molten Fe–Ni alloy (~8–10% S, O, Si)', state: 'Liquid', temperatureRange: '4,000 – 5,200 K', pressureRange: '135 – 330 GPa', color: '#f97316', description: 'Convection of conductive liquid iron powers Earth’s protective dipolar geodynamo.', status: 'inferred' },
      { id: 'mantle', name: 'Silicate Mantle', innerRadiusFraction: 0.55, outerRadiusFraction: 0.985, depthRangeKm: '35 – 2,890 km', composition: 'Peridotite, bridgmanite, Mg–Fe silicates', state: 'Solid', temperatureRange: '1,000 – 3,700 K', pressureRange: '1 – 135 GPa', color: '#b91c1c', description: 'Solid rock that convects slowly over millions of years, driving plate tectonics and volcanism.', status: 'inferred' },
      { id: 'crust', name: 'Crust & Lithosphere', innerRadiusFraction: 0.985, outerRadiusFraction: 1, depthRangeKm: '0 – 35 km (avg)', composition: 'Basalt (oceanic), granite (continental)', state: 'Solid', temperatureRange: '250 – 1,000 K', pressureRange: '0 – 1 GPa', color: '#2563eb', description: 'Rigid outer shell carrying oceans, continents, and Earth’s biosphere.', status: 'verified' },
    ],
  },
  {
    objectSlug: 'mars',
    name: 'Mars',
    radiusKm: 3389.5,
    modelSummary: 'Updated using seismic marsquake data returned by NASA’s InSight lander (2018–2022), revealing a larger, less-dense liquid core than pre-InSight estimates.',
    uncertaintyNote: 'Exact core sulfur/oxygen/carbon concentration and possible molten basal silicate layer remain actively refined.',
    referenceId: 'nasa-interior-models',
    layers: [
      { id: 'mars-core', name: 'Liquid Iron-Alloy Core', innerRadiusFraction: 0, outerRadiusFraction: 0.54, depthRangeKm: '1,560 – 3,390 km', composition: 'Fe–Ni enriched with S, O, C, H', state: 'Liquid', temperatureRange: '~1,900 – 2,300 K', pressureRange: '19 – 40 GPa', color: '#f59e0b', description: 'InSight seismic reflections show a liquid core roughly 1,830 km in radius.', status: 'inferred' },
      { id: 'mars-mantle', name: 'Silicate Mantle', innerRadiusFraction: 0.54, outerRadiusFraction: 0.975, depthRangeKm: '45 – 1,560 km', composition: 'Iron-rich olivine & pyroxene silicates', state: 'Solid', temperatureRange: '~800 – 1,900 K', pressureRange: '0.5 – 19 GPa', color: '#9a3412', description: 'Thick dormant mantle lacking modern global plate tectonics.', status: 'inferred' },
      { id: 'mars-crust', name: 'Basaltic Crust', innerRadiusFraction: 0.975, outerRadiusFraction: 1, depthRangeKm: '0 – 45 km (avg)', composition: 'Basalt coated in iron-oxide dust', state: 'Solid', temperatureRange: '140 – 800 K', pressureRange: '0 – 0.5 GPa', color: '#c4603a', description: 'Substantially thicker relative to planet size than Earth’s crust.', status: 'inferred' },
    ],
  },
  {
    objectSlug: 'moon',
    name: 'Moon',
    radiusKm: 1737.4,
    modelSummary: 'Constrained by Apollo passive seismic networks, lunar laser ranging, and GRAIL precision gravity mapping.',
    uncertaintyNote: 'Inner-core radius (~240 km) has modest uncertainty depending on assumed light-element density.',
    referenceId: 'nasa-interior-models',
    layers: [
      { id: 'moon-inner', name: 'Solid Inner Core', innerRadiusFraction: 0, outerRadiusFraction: 0.14, depthRangeKm: '1,497 – 1,737 km', composition: 'Solid iron-rich metal', state: 'Solid', temperatureRange: '~1,600 K', pressureRange: '4.5 – 5 GPa', color: '#fde047', description: 'Small compact core accounting for <2% of lunar mass.', status: 'inferred' },
      { id: 'moon-outer', name: 'Fluid Outer Core', innerRadiusFraction: 0.14, outerRadiusFraction: 0.21, depthRangeKm: '1,377 – 1,497 km', composition: 'Molten Fe alloy with sulfur', state: 'Liquid', temperatureRange: '~1,500 K', pressureRange: '4 – 4.5 GPa', color: '#ea580c', description: 'Thin molten shell surrounded by a partially molten boundary zone.', status: 'inferred' },
      { id: 'moon-mantle', name: 'Silicate Mantle', innerRadiusFraction: 0.21, outerRadiusFraction: 0.97, depthRangeKm: '40 – 1,377 km', composition: 'Olivine and orthopyroxene', state: 'Solid', temperatureRange: '~500 – 1,500 K', pressureRange: '0.2 – 4 GPa', color: '#64748b', description: 'Ancient magma-ocean cumulates now largely cooled and rigid.', status: 'inferred' },
      { id: 'moon-crust', name: 'Anorthositic Crust', innerRadiusFraction: 0.97, outerRadiusFraction: 1, depthRangeKm: '0 – 40 km (avg)', composition: 'Plagioclase highlands, mare basalts', state: 'Solid', temperatureRange: '100 – 500 K', pressureRange: '0 – 0.2 GPa', color: '#cbd5e1', description: 'GRAIL found the crust averages 34–43 km, thicker on the far side.', status: 'verified' },
    ],
  },
  {
    objectSlug: 'jupiter',
    name: 'Jupiter',
    radiusKm: 69911,
    modelSummary: 'Informed by NASA Juno high-precision gravity harmonics indicating a diluted, non-sharp heavy-element core.',
    uncertaintyNote: 'No direct seismology exists; pressure/phase transitions inside deep hydrogen remain active laboratory research.',
    referenceId: 'nasa-interior-models',
    layers: [
      { id: 'jup-core', name: 'Dilute Heavy-Element Core', innerRadiusFraction: 0, outerRadiusFraction: 0.35, depthRangeKm: '45,000 – 69,911 km', composition: 'Rock/ice mixed smoothly with H & He', state: 'Supercritical', temperatureRange: '~15,000 – 25,000 K', pressureRange: '>1,500 GPa', color: '#a8a29e', description: 'Juno favors a “fuzzy” core blended outward into metallic hydrogen.', status: 'inferred' },
      { id: 'jup-metal', name: 'Liquid Metallic Hydrogen', innerRadiusFraction: 0.35, outerRadiusFraction: 0.78, depthRangeKm: '15,000 – 45,000 km', composition: 'Pressure-ionized H + He', state: 'Degenerate / Metallic', temperatureRange: '~6,000 – 15,000 K', pressureRange: '100 – 1,500 GPa', color: '#38bdf8', description: 'Under extreme pressure, hydrogen conducts electricity and powers Jupiter’s massive magnetosphere.', status: 'inferred' },
      { id: 'jup-mol', name: 'Molecular H₂ / He Envelope', innerRadiusFraction: 0.78, outerRadiusFraction: 1, depthRangeKm: '0 – 15,000 km', composition: 'Molecular H₂, He, trace CH₄, NH₃, H₂O', state: 'Supercritical', temperatureRange: '165 – 6,000 K', pressureRange: '0.0001 – 100 GPa', color: '#d4b38b', description: 'Transitions continuously from cloud tops into dense supercritical fluid with no solid surface.', status: 'inferred' },
    ],
  },
  {
    objectSlug: 'saturn',
    name: 'Saturn',
    radiusKm: 58232,
    modelSummary: 'Constrained by Cassini gravity measurements and remarkable ring seismology detecting acoustic waves inside Saturn.',
    uncertaintyNote: 'The exact radial extent of the fuzzy core (~40–60% of radius) carries model sensitivity.',
    referenceId: 'nasa-interior-models',
    layers: [
      { id: 'sat-core', name: 'Extended Fuzzy Core', innerRadiusFraction: 0, outerRadiusFraction: 0.56, depthRangeKm: '26,000 – 58,232 km', composition: 'Rock, water/ammonia ices, mixed H/He', state: 'Supercritical', temperatureRange: '~10,000 – 14,000 K', pressureRange: '>400 GPa', color: '#9ca3af', description: 'Ring seismology points to a stably stratified, diffuse core spanning up to ~60% of Saturn’s radius.', status: 'inferred' },
      { id: 'sat-metal', name: 'Metallic Hydrogen Layer', innerRadiusFraction: 0.56, outerRadiusFraction: 0.68, depthRangeKm: '18,600 – 26,000 km', composition: 'Conductive liquid H + He rain', state: 'Degenerate / Metallic', temperatureRange: '~5,000 – 10,000 K', pressureRange: '100 – 400 GPa', color: '#60a5fa', description: 'Thinner than Jupiter’s metallic zone due to Saturn’s lower mass.', status: 'inferred' },
      { id: 'sat-mol', name: 'Molecular H₂ / He Envelope', innerRadiusFraction: 0.68, outerRadiusFraction: 1, depthRangeKm: '0 – 18,600 km', composition: '96.3% H₂, 3.25% He, NH₃ clouds', state: 'Supercritical', temperatureRange: '134 – 5,000 K', pressureRange: '0.0001 – 100 GPa', color: '#dfc694', description: 'Gives Saturn a mean density of just 0.687 g/cm³—less dense than liquid water.', status: 'inferred' },
    ],
  },
  {
    objectSlug: 'europa',
    name: 'Europa',
    radiusKm: 1560.8,
    modelSummary: 'Gravity and induced magnetic field data from NASA’s Galileo orbiter imply a differentiated icy ocean world.',
    uncertaintyNote: 'Exact ice-shell thickness (est. 15–25 km) and ocean depth (60–150 km) will be measured by Europa Clipper.',
    referenceId: 'nasa-interior-models',
    layers: [
      { id: 'eur-core', name: 'Iron-Rich Core', innerRadiusFraction: 0, outerRadiusFraction: 0.36, depthRangeKm: '1,000 – 1,561 km', composition: 'Metallic Fe / FeS', state: 'Solid', temperatureRange: '~1,500 K (est.)', pressureRange: '3 – 5 GPa', color: '#fb923c', description: 'Likely differentiated early during formation and tidal heating.', status: 'inferred' },
      { id: 'eur-mantle', name: 'Silicate Mantle', innerRadiusFraction: 0.36, outerRadiusFraction: 0.90, depthRangeKm: '150 – 1,000 km', composition: 'Silicate rock', state: 'Solid', temperatureRange: '280 – 1,500 K', pressureRange: '0.2 – 3 GPa', color: '#78716c', description: 'Direct contact with the ocean above may enable hydrothermal chemistry.', status: 'inferred' },
      { id: 'eur-ocean', name: 'Global Subsurface Ocean', innerRadiusFraction: 0.90, outerRadiusFraction: 0.985, depthRangeKm: '20 – 150 km', composition: 'Saline liquid water', state: 'Liquid', temperatureRange: '~260 – 273 K', pressureRange: '0.02 – 0.2 GPa', color: '#0284c7', description: 'Holds roughly twice the water volume of Earth’s oceans.', status: 'inferred' },
      { id: 'eur-ice', name: 'Water-Ice Shell', innerRadiusFraction: 0.985, outerRadiusFraction: 1, depthRangeKm: '0 – 20 km (est.)', composition: 'Crystalline water ice + salts', state: 'Solid', temperatureRange: '100 – 260 K', pressureRange: '0 – 0.02 GPa', color: '#e2e8f0', description: 'Fractured, geologically young crust constantly reshaped by tidal flexing.', status: 'estimated' },
    ],
  },
  {
    objectSlug: 'sun',
    name: 'Sun',
    radiusKm: 695700,
    modelSummary: 'Standard Solar Model rigorously tested against helioseismology (p-mode oscillation frequencies) and solar neutrino flux measurements.',
    uncertaintyNote: 'Exact heavy-element abundance (“solar abundance problem”) introduces slight discrepancies near the tachocline.',
    referenceId: 'nasa-nssdc-sun',
    layers: [
      { id: 'sun-core', name: 'Thermonuclear Core', innerRadiusFraction: 0, outerRadiusFraction: 0.25, depthRangeKm: '521,775 – 695,700 km', composition: 'Hot dense H / He plasma', state: 'Plasma', temperatureRange: '7 × 10⁶ – 1.57 × 10⁷ K', pressureRange: '~2.6 × 10⁷ GPa', color: '#fffbeb', description: 'Fuses ~600 million tonnes of hydrogen into helium every second.', status: 'inferred' },
      { id: 'sun-rad', name: 'Radiative Zone', innerRadiusFraction: 0.25, outerRadiusFraction: 0.71, depthRangeKm: '201,750 – 521,775 km', composition: 'Fully ionized H / He plasma', state: 'Plasma', temperatureRange: '2 × 10⁶ – 7 × 10⁶ K', pressureRange: '10⁴ – 10⁷ GPa', color: '#fbbf24', description: 'Photons scatter continually, requiring ~10⁵ years to random-walk outward.', status: 'inferred' },
      { id: 'sun-conv', name: 'Convective Envelope', innerRadiusFraction: 0.71, outerRadiusFraction: 0.999, depthRangeKm: '500 – 201,750 km', composition: 'Turbulent boiling H / He plasma', state: 'Plasma', temperatureRange: '5,772 – 2 × 10⁶ K', pressureRange: '0.01 – 10⁴ GPa', color: '#f97316', description: 'Rising hot cells and sinking cool plumes drive surface granulation and magnetic dynamo action.', status: 'inferred' },
      { id: 'sun-photo', name: 'Photosphere', innerRadiusFraction: 0.999, outerRadiusFraction: 1, depthRangeKm: '0 – 500 km', composition: 'Optical plasma boundary', state: 'Plasma', temperatureRange: '~4,400 – 6,000 K', pressureRange: '~0.01 GPa', color: '#ea580c', description: 'Thin visible shell emitting nearly all sunlight reaching Earth.', status: 'verified' },
    ],
  },
];

export const INTERIOR_BY_SLUG = Object.fromEntries(
  PLANETARY_INTERIORS.map((m) => [m.objectSlug, m]),
);
