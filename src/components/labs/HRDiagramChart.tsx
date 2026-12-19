'use client';

import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceDot,
} from 'recharts';
import type { HRPoint } from '@/lib/physics/stellar-evolution';

interface HRDiagramChartProps {
  track: HRPoint[];
  currentPoint: HRPoint;
}

export function HRDiagramChart({ track, currentPoint }: HRDiagramChartProps) {
  const data = track.map((pt) => ({
    ...pt,
    tempLabel: `${Math.round(pt.tempK).toLocaleString()} K`,
  }));

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 14, right: 18, left: 4, bottom: 18 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,178,255,0.12)" />
          <XAxis
            dataKey="logTeff"
            type="number"
            domain={[3.4, 4.7]}
            reversed
            stroke="#6e7f9f"
            tick={{ fontSize: 10, fill: '#94a3b8' }}
            label={{
              value: 'log₁₀(T_eff / K)  ← Hotter',
              position: 'insideBottom',
              offset: -10,
              fill: '#94a3b8',
              fontSize: 10,
            }}
          />
          <YAxis
            dataKey="logL"
            type="number"
            domain={[-4, 7]}
            stroke="#6e7f9f"
            tick={{ fontSize: 10, fill: '#94a3b8' }}
            label={{
              value: 'log₁₀(L / L☉)',
              angle: -90,
              position: 'insideLeft',
              fill: '#94a3b8',
              fontSize: 10,
            }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(6, 10, 22, 0.94)',
              border: '1px solid rgba(148,178,255,0.22)',
              borderRadius: '12px',
              fontSize: '11px',
              color: '#eef2ff',
            }}
            formatter={(_val, _name, item) => {
              const p = item?.payload as HRPoint;
              return [
                `${Math.round(p.tempK).toLocaleString()} K · ${p.luminositySolar.toExponential(2)} L☉`,
                p.stage,
              ];
            }}
          />
          <Line
            type="monotone"
            dataKey="logL"
            stroke="#4f8cff"
            strokeWidth={2}
            dot={{ r: 3.5, fill: '#22d3ee', strokeWidth: 0 }}
            activeDot={{ r: 5, fill: '#eab308' }}
          />
          <ReferenceDot
            x={currentPoint.logTeff}
            y={currentPoint.logL}
            r={7}
            fill={currentPoint.color}
            stroke="#ffffff"
            strokeWidth={2}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
