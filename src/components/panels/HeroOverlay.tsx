'use client';

import React from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Orbit, FlaskConical, ArrowRight } from 'lucide-react';
import { NeburionLogo } from '@/components/ui/NeburionLogo';
import { ROUTES } from '@/lib/routes';

interface HeroOverlayProps {
  visible: boolean;
  onEnter: () => void;
}

export function HeroOverlay({ visible, onEnter }: HeroOverlayProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45 } }}
          className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between bg-gradient-to-b from-[#03050a]/55 via-transparent to-[#03050a]/85 px-6 pt-28 pb-10 md:px-12"
        >
          <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="pointer-events-auto flex flex-col items-center gap-5"
            >
              <span className="rounded-full border border-[var(--accent-cyan)]/30 bg-[#050914]/65 px-4 py-1 font-mono text-[10px] uppercase tracking-[0.26em] text-[var(--accent-cyan)] backdrop-blur-md">
                Interactive 3D Digital Observatory
              </span>

              <NeburionLogo size="lg" showTagline className="flex-col gap-4 text-center" />

              <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] md:text-base">
                Navigate a scientifically grounded 3D universe spanning our Solar System, nearby exoplanets, deep-sky nebulae, supermassive black holes, and the cosmic web.
              </p>

              <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={onEnter}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--accent-blue)] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_rgba(79,140,255,0.45)] transition-all hover:bg-[#3f7df5] hover:shadow-[0_0_40px_rgba(34,211,238,0.45)]"
                >
                  <Compass className="h-4 w-4" />
                  Explore the Universe
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
                <Link
                  href={ROUTES.solarSystem}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--glass-border-hover)] bg-[#060b18]/70 px-6 py-3.5 text-sm font-medium text-[var(--text-primary)] backdrop-blur-md hover:bg-white/10 transition-colors"
                >
                  <Orbit className="h-4 w-4 text-[var(--accent-gold)]" />
                  Solar System Simulator
                </Link>
              </div>
            </motion.div>
          </div>

          <div className="pointer-events-auto mx-auto flex w-full max-w-5xl flex-wrap items-center justify-center gap-6 text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--text-muted)]">
            <span>60 Verified Specimens</span>
            <span className="hidden sm:inline text-white/20">·</span>
            <span>J2000 Keplerian Orbits</span>
            <span className="hidden sm:inline text-white/20">·</span>
            <Link href={ROUTES.labs} className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--accent-cyan)]">
              <FlaskConical className="h-3.5 w-3.5" />
              Astrophysics Labs
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
