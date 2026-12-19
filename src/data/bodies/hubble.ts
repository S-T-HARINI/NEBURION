import type { CelestialObject } from '@/types/celestial';

export const hubble: CelestialObject = {
  id: 'hubble',
  slug: 'hubble',
  name: 'Hubble Space Telescope',
  designation: 'HST · Low Earth Orbit',
  subtitle: 'Iconic optical–ultraviolet observatory operating for over three decades',
  category: 'mission',
  region: 'solar-system',
  summary:
    'Orbiting above Earth’s distorting atmosphere since 1990, Hubble pinned down the expansion rate of the universe, revealed supermassive black holes, and captured humanity’s most iconic cosmic portraits.',
  overview:
    'Over 1.6 million observations by Hubble have powered more than 21,000 peer-reviewed papers across planetary science, stellar nurseries, and deep-field cosmology.',
  structureDescription:
    'A 2.4-m Ritchey–Chrétien reflecting telescope powered by twin solar arrays, stabilized precisely by gyroscopes and fine guidance sensors.',
  motionDescription:
    'Circles Earth at ~530 km altitude every ~95 minutes at 7.6 km/s.',
  featured: false,
  explorerPosition: [11.2, 1.5, 5.6],
  metrics: {
    diameter: { label: 'Primary Mirror', value: '2.4', unit: 'm', status: 'verified', referenceId: 'nasa-science-missions' },
    mass: { label: 'Mass', value: '11,110', unit: 'kg', status: 'verified', referenceId: 'nasa-science-missions' },
    orbitalPeriod: { label: 'Orbital Period', value: '95.4', unit: 'min', status: 'verified', referenceId: 'nasa-science-missions' },
  },
  visualProfile: {
    rendererType: 'spacecraft', primaryColor: '#cbd5e1', secondaryColor: '#3b82f6', accentColor: '#e2e8f0',
    spacecraftType: 'telescope', radiusScale: 0.65, isArtisticRepresentation: false,
    representationNote: 'Simplified cylindrical spacecraft tube with twin solar wing arrays.',
  },
  relatedIds: ['jwst', 'earth', 'eagle-nebula', 'hd-189733b'],
  referenceIds: ['nasa-science-missions', 'esa-hubble-jwst'],
  tags: ['mission', 'telescope', 'optical', 'nasa', 'esa'],
  missionData: {
    agency: 'NASA / ESA',
    launchDate: 'April 24, 1990',
    status: 'Extended Mission',
    destination: 'Low Earth Orbit (~530 km)',
    missionType: 'UV / Optical / Near-IR Space Telescope',
    discoveries: [
      'Constrained the age of the universe (~13.8 Gyr) by calibrating Cepheid distances.',
      'Captured the Hubble Ultra Deep Field revealing thousands of infant galaxies.',
      'Tracked the Great Dimming ejection on Betelgeuse and aurorae on Jupiter.',
    ],
    milestones: [
      { date: '1990-04', title: 'Deployed from STS-31', description: 'Placed in LEO by Space Shuttle Discovery.', status: 'verified' },
      { date: '1993-12', title: 'Servicing Mission 1', description: 'Installed corrective optics restoring razor-sharp focus.', status: 'verified' },
      { date: '2009-05', title: 'Servicing Mission 4', description: 'Final shuttle upgrade installing WFC3 and COS instruments.', status: 'verified' },
    ],
  },
};
