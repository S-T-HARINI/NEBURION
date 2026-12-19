'use client';

import React, { useMemo } from 'react';
import { MOONS_BY_PARENT, SOLAR_SYSTEM_SIM_BODIES } from '@/data';
import { useUniverseStore } from '@/store/useUniverseStore';
import { useSimulationClock } from '@/hooks/useSimulationClock';
import {
  computeHeliocentricPositionAU,
  eclipticToSceneVector,
} from '@/lib/physics/kepler';
import { mapBodyRadius, mapDistanceAU } from '@/lib/physics/scales';
import { UniverseCanvas } from '../core/UniverseCanvas';
import { Starfield } from '../core/Starfield';
import { CameraController } from '../core/CameraController';
import { OrbitLine } from './OrbitLine';
import { CelestialNode } from './CelestialNode';

export function SolarSystemScene() {
  useSimulationClock(true);

  const simulationJD = useUniverseStore((s) => s.simulationJD);
  const scaleMode = useUniverseStore((s) => s.scaleMode);
  const showOrbits = useUniverseStore((s) => s.showOrbits);
  const showLabels = useUniverseStore((s) => s.showLabels);
  const selectedObjectId = useUniverseStore((s) => s.selectedObjectId);
  const graphicsQuality = useUniverseStore((s) => s.graphicsQuality);
  const cameraGoal = useUniverseStore((s) => s.cameraGoal);
  const clearCameraGoal = useUniverseStore((s) => s.clearCameraGoal);
  const focusObject = useUniverseStore((s) => s.focusObject);

  const positions = useMemo(() => {
    const map: Record<string, [number, number, number]> = {};
    for (const body of SOLAR_SYSTEM_SIM_BODIES) {
      if (body.id === 'sun' || !body.orbitalElements) {
        map[body.id] = [0, 0, 0];
      } else {
        const helio = computeHeliocentricPositionAU(body.orbitalElements, simulationJD);
        map[body.id] = eclipticToSceneVector(helio, (au) => mapDistanceAU(au, scaleMode));
      }
    }
    return map;
  }, [simulationJD, scaleMode]);

  return (
    <UniverseCanvas cameraPosition={[0, 48, 86]} fov={46}>
      <ambientLight intensity={0.28} color="#9fb6e8" />
      <pointLight position={[0, 0, 0]} intensity={3.8} decay={0.05} color="#fff2d6" />
      <directionalLight position={[15, 25, 20]} intensity={0.45} color="#dbeafe" />

      <Starfield quality={graphicsQuality} radius={380} />

      {showOrbits &&
        SOLAR_SYSTEM_SIM_BODIES.map((body) =>
          body.orbitalElements ? (
            <OrbitLine
              key={`orbit-${body.id}`}
              elements={body.orbitalElements}
              jd={simulationJD}
              scaleMode={scaleMode}
              color={body.visualProfile.primaryColor}
              highlighted={selectedObjectId === body.id}
            />
          ) : null,
        )}

      {SOLAR_SYSTEM_SIM_BODIES.map((body) => {
        const pos = positions[body.id] ?? [0, 0, 0];
        const radius = mapBodyRadius(body.visualProfile.radiusKm, body.category, scaleMode);
        const moons = MOONS_BY_PARENT[body.id] ?? [];
        return (
          <CelestialNode
            key={body.id}
            object={body}
            position={pos}
            radius={radius}
            moons={moons}
            jd={simulationJD}
            showOrbits={showOrbits}
            showLabels={showLabels}
            selectedId={selectedObjectId}
            onSelect={(obj, targetPos) => {
              const offsetDist = obj.id === 'sun' ? 16 : obj.category === 'moon' ? 4.5 : Math.max(5.5, radius * 5.2);
              focusObject(obj.id, targetPos, [offsetDist * 0.45, offsetDist * 0.48, offsetDist]);
            }}
          />
        );
      })}

      <CameraController
        goal={cameraGoal}
        onGoalComplete={clearCameraGoal}
        minDistance={2.2}
        maxDistance={380}
      />
    </UniverseCanvas>
  );
}
