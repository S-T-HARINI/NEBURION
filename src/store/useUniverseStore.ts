'use client';

import { create } from 'zustand';
import { EXPLORER_OVERVIEW_CAMERA, REGION_ANCHORS } from '@/data/explorerLayout';
import type { CosmicRegion } from '@/types/celestial';
import type { GraphicsQuality, ScaleMode } from '@/types/simulation';
import { dateToJulianDate } from '@/lib/physics/julian';

interface CameraGoal {
  position: [number, number, number];
  target: [number, number, number];
  version: number;
}

interface UniverseState {
  selectedObjectId: string | null;
  focusedObjectId: string | null;
  activeRegion: CosmicRegion | 'all';
  inspectorOpen: boolean;
  searchOpen: boolean;
  explorerEntered: boolean;

  simulationJD: number;
  isPlaying: boolean;
  daysPerSecond: number;
  showOrbits: boolean;
  showLabels: boolean;
  scaleMode: ScaleMode;
  graphicsQuality: GraphicsQuality;

  activeJourneyId: string | null;
  activeJourneyStep: number;

  cameraGoal: CameraGoal | null;

  selectObject: (id: string | null, openInspector?: boolean) => void;
  focusObject: (id: string, position?: [number, number, number], offset?: [number, number, number]) => void;
  focusRegion: (region: CosmicRegion) => void;
  resetOverview: () => void;
  setInspectorOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setExplorerEntered: (entered: boolean) => void;

  setSimulationJD: (jd: number) => void;
  setSimulationDate: (date: Date) => void;
  advanceTime: (deltaDays: number) => void;
  togglePlay: () => void;
  setIsPlaying: (playing: boolean) => void;
  setDaysPerSecond: (rate: number) => void;
  setShowOrbits: (show: boolean) => void;
  setShowLabels: (show: boolean) => void;
  setScaleMode: (mode: ScaleMode) => void;
  setGraphicsQuality: (quality: GraphicsQuality) => void;

  startJourney: (journeyId: string) => void;
  setJourneyStep: (step: number) => void;
  stopJourney: () => void;
  setCameraGoal: (position: [number, number, number], target: [number, number, number]) => void;
  clearCameraGoal: () => void;
}

export const useUniverseStore = create<UniverseState>((set) => ({
  selectedObjectId: null,
  focusedObjectId: null,
  activeRegion: 'all',
  inspectorOpen: false,
  searchOpen: false,
  explorerEntered: false,

  simulationJD: dateToJulianDate(new Date()),
  isPlaying: true,
  daysPerSecond: 12,
  showOrbits: true,
  showLabels: true,
  scaleMode: 'observatory',
  graphicsQuality: 'high',

  activeJourneyId: null,
  activeJourneyStep: 0,

  cameraGoal: null,

  selectObject: (id, openInspector = true) =>
    set({
      selectedObjectId: id,
      inspectorOpen: id ? openInspector : false,
    }),

  focusObject: (id, position, offset = [0, 2.8, 7.5]) =>
    set((state) => ({
      selectedObjectId: id,
      focusedObjectId: id,
      inspectorOpen: true,
      cameraGoal: position
        ? {
            position: [
              position[0] + offset[0],
              position[1] + offset[1],
              position[2] + offset[2],
            ],
            target: position,
            version: (state.cameraGoal?.version ?? 0) + 1,
          }
        : state.cameraGoal,
    })),

  focusRegion: (region) => {
    const anchor = REGION_ANCHORS.find((r) => r.id === region);
    if (!anchor) return;
    set((state) => ({
      activeRegion: region,
      focusedObjectId: null,
      cameraGoal: {
        position: anchor.cameraPosition,
        target: anchor.cameraTarget,
        version: (state.cameraGoal?.version ?? 0) + 1,
      },
    }));
  },

  resetOverview: () =>
    set((state) => ({
      activeRegion: 'all',
      focusedObjectId: null,
      inspectorOpen: false,
      cameraGoal: {
        position: EXPLORER_OVERVIEW_CAMERA.position,
        target: EXPLORER_OVERVIEW_CAMERA.target,
        version: (state.cameraGoal?.version ?? 0) + 1,
      },
    })),

  setInspectorOpen: (open) => set({ inspectorOpen: open }),
  setSearchOpen: (open) => set({ searchOpen: open }),
  setExplorerEntered: (entered) => set({ explorerEntered: entered }),

  setSimulationJD: (jd) => set({ simulationJD: jd }),
  setSimulationDate: (date) => set({ simulationJD: dateToJulianDate(date) }),
  advanceTime: (deltaDays) =>
    set((state) => ({ simulationJD: state.simulationJD + deltaDays })),
  togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
  setIsPlaying: (playing) => set({ isPlaying: playing }),
  setDaysPerSecond: (rate) => set({ daysPerSecond: rate }),
  setShowOrbits: (show) => set({ showOrbits: show }),
  setShowLabels: (show) => set({ showLabels: show }),
  setScaleMode: (mode) => set({ scaleMode: mode }),
  setGraphicsQuality: (quality) => set({ graphicsQuality: quality }),

  startJourney: (journeyId) => set({ activeJourneyId: journeyId, activeJourneyStep: 0 }),
  setJourneyStep: (step) => set({ activeJourneyStep: step }),
  stopJourney: () => set({ activeJourneyId: null, activeJourneyStep: 0 }),
  setCameraGoal: (position, target) =>
    set((state) => ({
      cameraGoal: {
        position,
        target,
        version: (state.cameraGoal?.version ?? 0) + 1,
      },
    })),
  clearCameraGoal: () => set({ cameraGoal: null }),
}));
