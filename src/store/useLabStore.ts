'use client';

import { create } from 'zustand';
import type { PhysicsLabModule } from '@/types/simulation';

interface LabState {
  interiorBodySlug: string;
  selectedLayerId: string | null;
  cutawayAngleDeg: number;

  stellarMassSolar: number;
  stellarAgeFraction: number;

  activePhysicsModule: PhysicsLabModule;

  timelineIndex: number;

  setInteriorBodySlug: (slug: string) => void;
  setSelectedLayerId: (id: string | null) => void;
  setCutawayAngleDeg: (angle: number) => void;

  setStellarMassSolar: (mass: number) => void;
  setStellarAgeFraction: (fraction: number) => void;

  setActivePhysicsModule: (mod: PhysicsLabModule) => void;
  setTimelineIndex: (index: number) => void;
}

export const useLabStore = create<LabState>((set) => ({
  interiorBodySlug: 'earth',
  selectedLayerId: 'outer-core',
  cutawayAngleDeg: 110,

  stellarMassSolar: 1.0,
  stellarAgeFraction: 0.28,

  activePhysicsModule: 'orbits',
  timelineIndex: 0,

  setInteriorBodySlug: (slug) => set({ interiorBodySlug: slug, selectedLayerId: null }),
  setSelectedLayerId: (id) => set({ selectedLayerId: id }),
  setCutawayAngleDeg: (angle) => set({ cutawayAngleDeg: angle }),

  setStellarMassSolar: (mass) => set({ stellarMassSolar: Math.min(40, Math.max(0.1, mass)) }),
  setStellarAgeFraction: (fraction) =>
    set({ stellarAgeFraction: Math.min(1, Math.max(0, fraction)) }),

  setActivePhysicsModule: (mod) => set({ activePhysicsModule: mod }),
  setTimelineIndex: (index) => set({ timelineIndex: index }),
}));
