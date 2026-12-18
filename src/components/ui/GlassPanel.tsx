import React from 'react';

interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'strong' | 'subtle';
  padded?: boolean;
}

export function GlassPanel({
  variant = 'default',
  padded = true,
  className = '',
  children,
  ...props
}: GlassPanelProps) {
  const variantClass =
    variant === 'strong'
      ? 'glass-panel-strong'
      : variant === 'subtle'
        ? 'bg-[rgba(10,16,34,0.48)] border border-[var(--glass-border)] backdrop-blur-md'
        : 'glass-panel';

  return (
    <div
      className={`rounded-2xl ${variantClass} ${padded ? 'p-5' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
