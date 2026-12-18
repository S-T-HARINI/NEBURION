import React from 'react';

interface NeburionLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: { icon: 24, text: 'text-sm tracking-[0.24em]', tagline: 'text-[9px] tracking-[0.22em]' },
  md: { icon: 32, text: 'text-lg tracking-[0.26em]', tagline: 'text-[10px] tracking-[0.24em]' },
  lg: { icon: 44, text: 'text-3xl md:text-5xl tracking-[0.3em]', tagline: 'text-xs md:text-sm tracking-[0.28em]' },
};

export function NeburionLogo({ size = 'md', showTagline = false, className = '' }: NeburionLogoProps) {
  const s = SIZE_MAP[size];

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width={s.icon}
        height={s.icon}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="neb-ring" x1="6" y1="36" x2="42" y2="12" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4f8cff" />
            <stop offset="0.55" stopColor="#22d3ee" />
            <stop offset="1" stopColor="#8b5cf6" />
          </linearGradient>
          <radialGradient id="neb-core" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(24 24) rotate(90) scale(7)">
            <stop stopColor="#fef08a" />
            <stop offset="0.6" stopColor="#eab308" />
            <stop offset="1" stopColor="#eab308" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="24" cy="24" r="19" stroke="rgba(148,178,255,0.22)" strokeWidth="1" />
        <ellipse
          cx="24"
          cy="24"
          rx="20"
          ry="8.5"
          transform="rotate(-24 24 24)"
          stroke="url(#neb-ring)"
          strokeWidth="1.75"
        />
        <ellipse
          cx="24"
          cy="24"
          rx="14"
          ry="5.5"
          transform="rotate(34 24 24)"
          stroke="rgba(139,92,246,0.55)"
          strokeWidth="1"
        />
        <circle cx="24" cy="24" r="6.5" fill="url(#neb-core)" />
        <circle cx="24" cy="24" r="2.6" fill="#fffbeb" />
        <circle cx="41.5" cy="16.2" r="2" fill="#22d3ee" />
      </svg>
      <div className="flex flex-col leading-none">
        <span className={`font-display font-semibold uppercase text-[var(--text-primary)] ${s.text}`}>
          NEBURION
        </span>
        {showTagline && (
          <span className={`mt-1.5 font-mono uppercase text-[var(--text-secondary)] ${s.tagline}`}>
            Beyond What We Know
          </span>
        )}
      </div>
    </div>
  );
}
