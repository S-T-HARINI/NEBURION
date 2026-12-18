import Link from 'next/link';
import { Compass, ArrowLeft } from 'lucide-react';
import { NeburionLogo } from '@/components/ui/NeburionLogo';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-24 observatory-grid">
      <div className="glass-panel rounded-2xl p-8 md:p-12 max-w-lg w-full text-center space-y-6">
        <div className="flex justify-center">
          <NeburionLogo size="md" />
        </div>
        <div className="space-y-2">
          <p className="font-mono text-xs tracking-[0.25em] uppercase text-[var(--accent-cyan)]">
            Signal Lost · Sector 404
          </p>
          <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">
            Uncharted Coordinates
          </h1>
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            The celestial object or observatory sector you requested is not present in the current catalogue index.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-blue)] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#3f7df5] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Return Home
          </Link>
          <Link
            href="/catalogue"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--glass-border-hover)] bg-white/5 px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:bg-white/10 transition-colors"
          >
            <Compass className="w-4 h-4" />
            Browse Catalogue
          </Link>
        </div>
      </div>
    </div>
  );
}
