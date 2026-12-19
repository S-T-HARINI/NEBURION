'use client';

import React, { useEffect, useRef } from 'react';
import { stepOrbitalBody } from '@/lib/physics/gravity';
import type { OrbitalSandboxBody } from '@/types/simulation';

interface OrbitalDynamicsCanvasProps {
  massSolar: number;
  initialSpeedFactor: number;
  initialRadiusAU: number;
  playing: boolean;
  resetSignal: number;
  onTelemetry: (body: OrbitalSandboxBody) => void;
}

export function OrbitalDynamicsCanvas({
  massSolar,
  initialSpeedFactor,
  initialRadiusAU,
  playing,
  resetSignal,
  onTelemetry,
}: OrbitalDynamicsCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef<{
    body: OrbitalSandboxBody;
    trail: Array<{ x: number; y: number }>;
  }>({
    body: { x: initialRadiusAU, y: 0, vx: 0, vy: 2 * Math.PI },
    trail: [],
  });

  useEffect(() => {
    const vCirc = Math.sqrt((4 * Math.PI * Math.PI * massSolar) / Math.max(0.2, initialRadiusAU));
    const body = {
      x: initialRadiusAU,
      y: 0,
      vx: 0,
      vy: vCirc * initialSpeedFactor,
    };
    stateRef.current = { body, trail: [{ x: body.x, y: body.y }] };
    onTelemetry(body);
  }, [massSolar, initialSpeedFactor, initialRadiusAU, resetSignal, onTelemetry]);

  useEffect(() => {
    let rafId = 0;
    let tickCount = 0;

    const render = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const w = canvas.width;
      const h = canvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const scale = Math.min(w, h) / 7.2;

      if (playing) {
        for (let i = 0; i < 4; i++) {
          stateRef.current.body = stepOrbitalBody(stateRef.current.body, 0.0025, massSolar);
        }
        const b = stateRef.current.body;
        if (Math.hypot(b.x, b.y) < 12) {
          stateRef.current.trail.push({ x: b.x, y: b.y });
          if (stateRef.current.trail.length > 420) stateRef.current.trail.shift();
        }
        tickCount++;
        if (tickCount % 3 === 0) onTelemetry(b);
      }

      // Clear deep observatory backdrop
      ctx.fillStyle = '#040712';
      ctx.fillRect(0, 0, w, h);

      // Subtle polar reference grid
      ctx.strokeStyle = 'rgba(148, 178, 255, 0.08)';
      ctx.lineWidth = 1;
      for (const rAU of [1, 2, 3]) {
        ctx.beginPath();
        ctx.arc(cx, cy, rAU * scale, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Trail
      const trail = stateRef.current.trail;
      if (trail.length > 1) {
        ctx.beginPath();
        ctx.moveTo(cx + trail[0].x * scale, cy - trail[0].y * scale);
        for (let i = 1; i < trail.length; i++) {
          ctx.lineTo(cx + trail[i].x * scale, cy - trail[i].y * scale);
        }
        ctx.strokeStyle = '#22d3ee';
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Central Star glow
      const starGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, 26);
      starGrad.addColorStop(0, '#fffbeb');
      starGrad.addColorStop(0.35, '#fbbf24');
      starGrad.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = starGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 26, 0, Math.PI * 2);
      ctx.fill();

      // Orbiting body
      const b = stateRef.current.body;
      const bx = cx + b.x * scale;
      const by = cy - b.y * scale;
      ctx.beginPath();
      ctx.arc(bx, by, 7, 0, Math.PI * 2);
      ctx.fillStyle = '#60a5fa';
      ctx.fill();
      ctx.strokeStyle = '#dbeafe';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Velocity vector arrow
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + b.vx * 5, by - b.vy * 5);
      ctx.strokeStyle = '#eab308';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, [massSolar, playing, onTelemetry]);

  return (
    <canvas
      ref={canvasRef}
      width={680}
      height={420}
      className="h-full w-full rounded-xl border border-[var(--glass-border)] bg-[#040712]"
      aria-label="Interactive Velocity Verlet orbital dynamics simulation"
    />
  );
}
