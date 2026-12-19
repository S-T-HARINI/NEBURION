'use client';

import React, { useMemo, useState } from 'react';
import { Html, Line } from '@react-three/drei';
import type { ThreeEvent } from '@react-three/fiber';
import {
  CELESTIAL_OBJECTS,
  EXPLORER_CONNECTIONS,
  OBJECT_BY_ID,
} from '@/data';
import { useUniverseStore } from '@/store/useUniverseStore';
import { UniverseCanvas } from '../core/UniverseCanvas';
import { Starfield } from '../core/Starfield';
import { CameraController } from '../core/CameraController';
import { SpecimenRenderer } from '../specimens/SpecimenRenderer';
import type { CelestialObject } from '@/types/celestial';

interface CosmicExplorerSceneProps {
  autoRotate?: boolean;
}

function ExplorerObjectNode({
  obj,
  selected,
  showLabels,
  onSelect,
}: {
  obj: CelestialObject;
  selected: boolean;
  showLabels: boolean;
  onSelect: (obj: CelestialObject) => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <group position={obj.explorerPosition}>
      <group
        onClick={(e: ThreeEvent<MouseEvent>) => {
          e.stopPropagation();
          onSelect(obj);
        }}
        onPointerOver={(e: ThreeEvent<PointerEvent>) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        <SpecimenRenderer object={obj} radiusOverride={obj.visualProfile.radiusScale * 0.92} />
      </group>

      {(showLabels || selected || hovered) && (obj.featured || selected || hovered) && (
        <Html
          position={[0, obj.visualProfile.radiusScale + 1.15, 0]}
          center
          distanceFactor={58}
          style={{ pointerEvents: 'none' }}
        >
          <div
            className={`whitespace-nowrap rounded-full border px-2 py-0.5 font-mono text-[10px] tracking-[0.06em] backdrop-blur-md transition-all ${
              selected
                ? 'border-cyan-400/70 bg-cyan-500/20 text-cyan-100'
                : hovered
                  ? 'border-blue-300/60 bg-[#080d1c]/90 text-white'
                  : 'border-white/15 bg-[#050914]/65 text-slate-200'
            }`}
          >
            {obj.name}
          </div>
        </Html>
      )}
    </group>
  );
}

export function CosmicExplorerScene({ autoRotate = false }: CosmicExplorerSceneProps) {
  const selectedObjectId = useUniverseStore((s) => s.selectedObjectId);
  const activeRegion = useUniverseStore((s) => s.activeRegion);
  const showLabels = useUniverseStore((s) => s.showLabels);
  const graphicsQuality = useUniverseStore((s) => s.graphicsQuality);
  const cameraGoal = useUniverseStore((s) => s.cameraGoal);
  const clearCameraGoal = useUniverseStore((s) => s.clearCameraGoal);
  const focusObject = useUniverseStore((s) => s.focusObject);
  const explorerEntered = useUniverseStore((s) => s.explorerEntered);

  const visibleObjects = useMemo(() => {
    if (activeRegion === 'all') return CELESTIAL_OBJECTS;
    return CELESTIAL_OBJECTS.filter((o) => o.region === activeRegion);
  }, [activeRegion]);

  const connectionLines = useMemo(() => {
    return EXPLORER_CONNECTIONS.map(([aId, bId]) => {
      const a = OBJECT_BY_ID[aId];
      const b = OBJECT_BY_ID[bId];
      if (!a || !b) return null;
      return {
        key: `${aId}-${bId}`,
        points: [a.explorerPosition, b.explorerPosition] as Array<[number, number, number]>,
      };
    }).filter((x): x is { key: string; points: Array<[number, number, number]> } => Boolean(x));
  }, []);

  return (
    <UniverseCanvas cameraPosition={[12, 26, 64]} fov={48}>
      <ambientLight intensity={0.42} color="#b4c8f0" />
      <pointLight position={[0, 0, 0]} intensity={2.6} decay={0.05} color="#ffebb8" />
      <directionalLight position={[40, 60, 40]} intensity={0.75} color="#dbeafe" />
      <directionalLight position={[-40, -20, -30]} intensity={0.35} color="#8b5cf6" />

      <Starfield quality={graphicsQuality} radius={340} />

      {connectionLines.map((line) => (
        <Line
          key={line.key}
          points={line.points}
          color="#4f8cff"
          lineWidth={0.65}
          transparent
          opacity={0.18}
        />
      ))}

      {visibleObjects.map((obj) => (
        <ExplorerObjectNode
          key={obj.id}
          obj={obj}
          selected={selectedObjectId === obj.id}
          showLabels={showLabels && explorerEntered}
          onSelect={(target) => {
            const dist = Math.max(6, target.visualProfile.radiusScale * 4.4);
            focusObject(target.id, target.explorerPosition, [dist * 0.45, dist * 0.42, dist]);
          }}
        />
      ))}

      <CameraController
        goal={cameraGoal}
        onGoalComplete={clearCameraGoal}
        minDistance={3}
        maxDistance={260}
        autoRotate={autoRotate}
        autoRotateSpeed={0.22}
      />
    </UniverseCanvas>
  );
}
