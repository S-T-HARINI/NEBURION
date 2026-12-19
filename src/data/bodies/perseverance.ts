import type { CelestialObject } from '@/types/celestial';

export const perseverance: CelestialObject = {
  id: 'perseverance',
  slug: 'perseverance',
  name: 'Perseverance Rover',
  designation: 'Mars 2020 · Jezero Crater',
  subtitle: 'Nuclear-powered astrobiology rover caching Martian rock cores',
  category: 'mission',
  region: 'solar-system',
  summary:
    'Exploring an ancient river delta inside Jezero Crater, Perseverance searches for signs of past microbial life, produces oxygen from Martian CO₂ (MOXIE), and caches cores for future return.',
  overview:
    'Perseverance also deployed Ingenuity—the first aircraft to execute powered, controlled flight on another planet (completing 72 flights).',
  structureDescription:
    'Six-wheeled 1,025-kg rover powered by an MMRTG, equipped with robotic coring arm, Mastcam-Z, SuperCam laser spectrometer, and ground-penetrating radar.',
  motionDescription:
    'Traverses lakebed mudstones and delta rims inside Jezero Crater (18.38°N, 77.58°E).',
  featured: false,
  explorerPosition: [15.2, 0.2, -3.4],
  metrics: {
    mass: { label: 'Rover Mass', value: '1,025', unit: 'kg', status: 'verified', referenceId: 'nasa-science-missions' },
  },
  visualProfile: {
    rendererType: 'spacecraft', primaryColor: '#e2e8f0', secondaryColor: '#c4603a', accentColor: '#22d3ee',
    spacecraftType: 'rover', radiusScale: 0.56, isArtisticRepresentation: false,
    representationNote: 'Simplified Mars rover chassis with camera mast and wheels.',
  },
  relatedIds: ['mars', 'phobos'],
  referenceIds: ['nasa-science-missions'],
  tags: ['mission', 'mars', 'rover', 'astrobiology', 'nasa'],
  missionData: {
    agency: 'NASA / JPL',
    launchDate: 'July 30, 2020',
    status: 'Active',
    destination: 'Jezero Crater, Mars',
    missionType: 'Surface Astrobiology Rover',
    discoveries: [
      'Confirmed igneous crater floor and layered sedimentary river delta deposits.',
      'MOXIE successfully generated breathable oxygen from Mars’s CO₂ atmosphere.',
      'Ingenuity helicopter proved aerodynamic flight in 1% Earth-density air.',
    ],
    milestones: [
      { date: '2021-02', title: 'Jezero Crater Landing', description: 'Sky-crane touchdown in ancient Martian lakebed.', status: 'verified' },
      { date: '2021-04', title: 'First Powered Flight on Mars', description: 'Ingenuity rose 3 m above Wright Brothers Field.', status: 'verified' },
      { date: '2024-07', title: 'Cheyava Falls Sample', description: 'Cored intriguing “leopard spot” mudstone rock for study.', status: 'verified' },
    ],
  },
};
