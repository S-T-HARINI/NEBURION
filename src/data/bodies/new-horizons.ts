import type { CelestialObject } from '@/types/celestial';

export const newHorizons: CelestialObject = {
  id: 'new-horizons',
  slug: 'new-horizons',
  name: 'New Horizons',
  designation: 'Kuiper Belt Flyby Probe',
  subtitle: 'Fastest spacecraft launched directly from Earth, unveiling Pluto',
  category: 'mission',
  region: 'solar-system',
  summary:
    'In July 2015 New Horizons swept just 12,500 km past Pluto, transforming the distant dwarf planet into a dynamic world of nitrogen glaciers and water-ice mountains.',
  overview:
    'It later completed the farthest flyby in history at the contact-binary Kuiper Belt object Arrokoth (2019) and continues studying the outer heliosphere beyond 60 AU.',
  structureDescription:
    'Compact piano-sized triangular chassis (478 kg dry mass) with a 2.1-m dish antenna and RTG power source.',
  motionDescription:
    'Cruising outbound through the Kuiper Belt at ~13.7 km/s.',
  featured: false,
  explorerPosition: [36.9, 3.2, 3.6],
  metrics: {
    distanceFromEarth: { label: 'Distance from Sun', value: '>60', unit: 'AU', status: 'estimated', referenceId: 'nasa-science-missions' },
    mass: { label: 'Launch Mass', value: '478', unit: 'kg', status: 'verified', referenceId: 'nasa-science-missions' },
  },
  visualProfile: {
    rendererType: 'spacecraft', primaryColor: '#cbd5e1', secondaryColor: '#f59e0b', accentColor: '#22d3ee',
    spacecraftType: 'probe', radiusScale: 0.6, isArtisticRepresentation: false,
    representationNote: 'Simplified triangular spacecraft bus with high-gain antenna.',
  },
  relatedIds: ['pluto', 'eris', 'voyager-1'],
  referenceIds: ['nasa-science-missions'],
  tags: ['mission', 'pluto', 'kuiper-belt', 'nasa'],
  missionData: {
    agency: 'NASA / JHU APL',
    launchDate: 'January 19, 2006',
    status: 'Extended Mission',
    destination: 'Pluto, Charon, Arrokoth & Kuiper Belt',
    missionType: 'Fast Outer-System Flyby',
    discoveries: [
      'Revealed Sputnik Planitia’s convecting nitrogen-ice glacier basin on Pluto.',
      'Detected blue tholin haze layers and putative cryovolcanoes.',
      'Imaged primordial contact binary Arrokoth (486958) at 43 AU.',
    ],
    milestones: [
      { date: '2006-01', title: 'High-Speed Launch', description: 'Departed Earth at 16.26 km/s aboard Atlas V 551.', status: 'verified' },
      { date: '2015-07', title: 'Pluto Flyby', description: 'First close reconnaissance of the Pluto–Charon system.', status: 'verified' },
      { date: '2019-01', title: 'Arrokoth Flyby', description: 'Farthest planetary body explored up close.', status: 'verified' },
    ],
  },
};
