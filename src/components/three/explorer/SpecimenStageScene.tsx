'use client';

import React from 'react';
import type { CelestialObject } from '@/types/celestial';
import { UniverseCanvas } from '../core/UniverseCanvas';
import { Starfield } from '../core/Starfield';
import { CameraController } from '../core/CameraController';
import { SpecimenRenderer } from '../specimens/SpecimenRenderer';

interface SpecimenStageSceneProps {
  object: CelestialObject;
}

export function SpecimenStageScene({ object }: SpecimenStageSceneProps) {
  const camDist =
    object.visualProfile.rendererType === 'galaxy'
      ? 11
      : object.visualProfile.rendererType === 'nebula'
        ? 11.5
        : object.visualProfile.rendererType === 'black-hole'
          ? 7.8
          : object.visualProfile.hasRings
            ? 7.5
            : 5.8;

  return (
    <UniverseCanvas cameraPosition={[camDist * 0.42, camDist * 0.32, camDist]} fov={42}>
      <ambientLight intensity={0.45} color="#cbd5e1" />
      <directionalLight position={[10, 8, 12]} intensity={1.8} color="#fff7ed" />
      <directionalLight position={[-10, -4, -8]} intensity={0.55} color="#60a5fa" />
      <pointLight position={[0, 4, 6]} intensity={0.6} color="#a5b4fc" />

      <Starfield quality="medium" radius={180} />

      <SpecimenRenderer object={object} radiusOverride={2.0} spinSpeed={0.14} />

      <CameraController
        minDistance={3.0}
        maxDistance={22}
        autoRotate={object.visualProfile.rendererType === 'spacecraft'}
        autoRotateSpeed={0.6}
      />
    </UniverseCanvas>
  );
}
