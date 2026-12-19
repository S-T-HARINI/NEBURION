'use client';

import { useEffect, useRef } from 'react';
import { useUniverseStore } from '@/store/useUniverseStore';

/**
 * Smoothly advances the Julian Date clock using requestAnimationFrame when playing.
 */
export function useSimulationClock(active = true): void {
  const isPlaying = useUniverseStore((s) => s.isPlaying);
  const daysPerSecond = useUniverseStore((s) => s.daysPerSecond);
  const advanceTime = useUniverseStore((s) => s.advanceTime);
  const lastTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (!active || !isPlaying) {
      lastTimeRef.current = null;
      return;
    }

    let frameId = 0;
    const tick = (now: number) => {
      if (lastTimeRef.current !== null) {
        const dtSec = Math.min(0.1, (now - lastTimeRef.current) / 1000);
        advanceTime(dtSec * daysPerSecond);
      }
      lastTimeRef.current = now;
      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [active, isPlaying, daysPerSecond, advanceTime]);
}
