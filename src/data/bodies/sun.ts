import type { CelestialObject } from '@/types/celestial';

export const sun: CelestialObject = {
  id: 'sun',
  slug: 'sun',
  name: 'Sun',
  designation: 'Sol · G2V',
  subtitle: 'G-type main-sequence star anchoring our Solar System',
  category: 'star',
  region: 'solar-system',
  summary:
    'Containing 99.86% of the Solar System’s mass, the Sun is a hot magnetized plasma sphere powered by proton–proton hydrogen fusion in its core.',
  overview:
    'The Sun is a Population I yellow dwarf star situated about 26,660 light-years from the center of the Milky Way in the Orion Arm. Radiating 3.828 × 10²⁶ watts of electromagnetic energy, its light governs planetary climates, atmospheric photochemistry, and the heliosphere extending past Pluto.',
  structureDescription:
    'Its interior transitions from a 15-million-kelvin thermonuclear core through a dense radiative zone and a turbulent convective envelope. Above the visible photosphere lie the chromosphere, transition region, and million-kelvin corona driving the continuous solar wind.',
  motionDescription:
    'The Sun exhibits differential rotation: its equator completes one sidereal turn in ~25.05 days, while polar latitudes take ~34.4 days. Simultaneously, it orbits the Galactic Center at roughly 220–230 km/s with a period near 225–250 million years.',
  featured: true,
  explorerPosition: [0, 0, 0],
  metrics: {
    diameter: { label: 'Mean Diameter', value: '1,392,700', unit: 'km', status: 'verified', note: 'Nominal IAU 2015 solar radius × 2 (695,700 km).', referenceId: 'iau-2015' },
    mass: { label: 'Mass', value: '1.9885 × 10³⁰', unit: 'kg', status: 'verified', note: '332,946 Earth masses.', referenceId: 'nasa-nssdc-sun' },
    temperature: { label: 'Effective Temperature', value: '5,772', unit: 'K', status: 'verified', note: 'Photospheric nominal temperature; core ≈ 1.57 × 10⁷ K (inferred).', referenceId: 'iau-2015' },
    gravity: { label: 'Surface Gravity', value: '274.0', unit: 'm/s²', status: 'verified', note: '27.9 × Earth gravity at the photosphere.', referenceId: 'nasa-nssdc-sun' },
    composition: { label: 'Composition (by mass)', value: '73.5% H, 24.9% He, 1.6% heavier', status: 'estimated', note: 'Derived from photospheric spectroscopy and helioseismology.', referenceId: 'nasa-nssdc-sun' },
    rotation: { label: 'Sidereal Rotation (Equator)', value: '25.05', unit: 'days', status: 'verified', note: 'Differential rotation slows toward the poles.', referenceId: 'nasa-nssdc-sun' },
    luminosity: { label: 'Luminosity', value: '3.828 × 10²⁶', unit: 'W', status: 'verified', note: 'IAU 2015 nominal solar luminosity (1 L☉).', referenceId: 'iau-2015' },
    spectralType: { label: 'Spectral Class', value: 'G2V', status: 'verified', referenceId: 'nasa-nssdc-sun' },
    distanceFromEarth: { label: 'Mean Distance from Earth', value: '1.000', unit: 'AU', note: '149,597,870.7 km exact definition of 1 AU.', status: 'verified', referenceId: 'iau-2015' },
    age: { label: 'Age', value: '4.60', unit: 'Gyr', status: 'estimated', referenceId: 'nasa-nssdc-sun' },
  },
  visualProfile: {
    rendererType: 'star',
    primaryColor: '#ffbf5b',
    secondaryColor: '#ff7a18',
    accentColor: '#fff5cf',
    radiusScale: 3.1,
    radiusKm: 695700,
    spectralClass: 'G2V',
    isArtisticRepresentation: false,
    representationNote: 'Animated procedural solar plasma convection and limb-darkening shader informed by SDO imagery; granulation scale is exaggerated for visibility.',
  },
  relatedIds: ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'parker-solar-probe', 'milky-way'],
  referenceIds: ['nasa-nssdc-sun', 'iau-2015'],
  tags: ['star', 'solar-system', 'g2v', 'fusion', 'plasma', 'heliosphere'],
};
