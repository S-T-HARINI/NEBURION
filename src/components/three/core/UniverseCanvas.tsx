'use client';

import React from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { useWebGLSupport } from '@/hooks/useWebGLSupport';
import { useUniverseStore } from '@/store/useUniverseStore';
import { WebGLFallback } from '@/components/ui/WebGLFallback';
import { CanvasErrorBoundary } from './CanvasErrorBoundary';

interface UniverseCanvasProps {
  children: React.ReactNode;
  cameraPosition?: [number, number, number];
  fov?: number;
  className?: string;
}

export function UniverseCanvas({
  children,
  cameraPosition = [12, 28, 68],
  fov = 48,
  className = 'h-full w-full',
}: UniverseCanvasProps) {
  const webglSupported = useWebGLSupport();
  const quality = useUniverseStore((s) => s.graphicsQuality);

  if (!webglSupported) {
    return <WebGLFallback />;
  }

  const dpr: [number, number] =
    quality === 'low' ? [1, 1] : quality === 'medium' ? [1, 1.5] : [1, 2];

  return (
    <CanvasErrorBoundary>
      <div className={className}>
        <Canvas
          dpr={dpr}
          camera={{ position: cameraPosition, fov, near: 0.1, far: 1200 }}
          gl={{
            antialias: quality !== 'low',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
            powerPreference: 'high-performance',
          }}
          style={{ background: '#03050a' }}
        >
          <color attach="background" args={['#03050a']} />
          {children}
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
