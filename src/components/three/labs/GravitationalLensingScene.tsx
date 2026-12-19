'use client';

import React, { useEffect, useRef } from 'react';

interface GravitationalLensingSceneProps {
  massSolarLog10: number;
  sourceOffsetY: number;
}

/** Interactive 2D relativistic gravitational lensing field showing Einstein ring formation. */
export function GravitationalLensingScene({
  massSolarLog10,
  sourceOffsetY,
}: GravitationalLensingSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;

    const imageData = ctx.createImageData(w, h);
    const data = imageData.data;

    // Visual Einstein radius scaled from log10(M)
    const thetaE = 24 + (massSolarLog10 - 5) * 14;
    const sx = cx;
    const sy = cy + sourceOffsetY * 68;

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const dx = x - cx;
        const dy = y - cy;
        const r = Math.hypot(dx, dy);
        const idx = (y * w + x) * 4;

        // Point-mass lens mapping β = θ - θ_E² / θ
        const scale = r > 0.5 ? 1 - (thetaE * thetaE) / (r * r) : 0;
        const bx = cx + dx * scale;
        const by = cy + dy * scale;

        // Background galaxy source intensity at mapped position β
        const sdx = bx - sx;
        const sdy = by - sy;
        const sd = Math.hypot(sdx, sdy);
        const sourceGlow = Math.exp(-(sd * sd) / (2 * 13 * 13));

        // Subtle background grid lines bent by spacetime curvature
        const gridX = Math.abs(((bx % 38) + 38) % 38 - 19);
        const gridY = Math.abs(((by % 38) + 38) % 38 - 19);
        const grid = gridX < 0.9 || gridY < 0.9 ? 0.14 : 0;

        // Black hole shadow mask
        const shadow = r < thetaE * 0.34 ? 0 : 1;

        const rCol = (4 + sourceGlow * 255 + grid * 70) * shadow;
        const gCol = (7 + sourceGlow * 195 + grid * 140) * shadow;
        const bCol = (18 + sourceGlow * 140 + grid * 255) * shadow;

        data[idx] = Math.min(255, Math.round(rCol));
        data[idx + 1] = Math.min(255, Math.round(gCol));
        data[idx + 2] = Math.min(255, Math.round(bCol));
        data[idx + 3] = 255;
      }
    }

    ctx.putImageData(imageData, 0, 0);

    // Subtle Einstein ring dashed guide
    ctx.setLineDash([4, 5]);
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.35)';
    ctx.beginPath();
    ctx.arc(cx, cy, thetaE, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }, [massSolarLog10, sourceOffsetY]);

  return (
    <canvas
      ref={canvasRef}
      width={640}
      height={380}
      className="h-full w-full rounded-xl border border-[var(--glass-border)] bg-[#040712]"
      aria-label="Interactive Schwarzschild gravitational lensing Einstein ring simulation"
    />
  );
}
