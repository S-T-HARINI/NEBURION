'use client';

import React, { useEffect, useRef } from 'react';
import { OrbitControls } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface CameraGoal {
  position: [number, number, number];
  target: [number, number, number];
  version: number;
}

interface CameraControllerProps {
  goal?: CameraGoal | null;
  onGoalComplete?: () => void;
  minDistance?: number;
  maxDistance?: number;
  autoRotate?: boolean;
  autoRotateSpeed?: number;
}

export function CameraController({
  goal,
  onGoalComplete,
  minDistance = 2.5,
  maxDistance = 260,
  autoRotate = false,
  autoRotateSpeed = 0.25,
}: CameraControllerProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera } = useThree();
  const prefersReduced = useReducedMotion();

  const animatingRef = useRef(false);
  const targetPosRef = useRef(new THREE.Vector3());
  const targetLookRef = useRef(new THREE.Vector3());
  const lastVersionRef = useRef<number | null>(null);

  useEffect(() => {
    if (!goal || goal.version === lastVersionRef.current) return;
    lastVersionRef.current = goal.version;

    targetPosRef.current.set(...goal.position);
    targetLookRef.current.set(...goal.target);

    if (prefersReduced && controlsRef.current) {
      camera.position.copy(targetPosRef.current);
      controlsRef.current.target.copy(targetLookRef.current);
      controlsRef.current.update();
      animatingRef.current = false;
      onGoalComplete?.();
    } else {
      animatingRef.current = true;
    }
  }, [goal, camera, prefersReduced, onGoalComplete]);

  useFrame((_, delta) => {
    if (!animatingRef.current || !controlsRef.current) return;
    const step = 1 - Math.exp(-Math.min(delta, 0.05) * 3.6);

    camera.position.lerp(targetPosRef.current, step);
    controlsRef.current.target.lerp(targetLookRef.current, step);
    controlsRef.current.update();

    if (
      camera.position.distanceTo(targetPosRef.current) < 0.08 &&
      controlsRef.current.target.distanceTo(targetLookRef.current) < 0.08
    ) {
      camera.position.copy(targetPosRef.current);
      controlsRef.current.target.copy(targetLookRef.current);
      controlsRef.current.update();
      animatingRef.current = false;
      onGoalComplete?.();
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.06}
      enablePan
      enableZoom
      minDistance={minDistance}
      maxDistance={maxDistance}
      autoRotate={autoRotate && !prefersReduced}
      autoRotateSpeed={autoRotateSpeed}
      onStart={() => {
        // Cancel automated fly-to if the user takes control
        if (animatingRef.current) {
          animatingRef.current = false;
          onGoalComplete?.();
        }
      }}
    />
  );
}
