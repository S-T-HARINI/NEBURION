'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Menu, X } from 'lucide-react';
import { NeburionLogo } from '@/components/ui/NeburionLogo';
import { PRIMARY_NAV_LINKS, ROUTES } from '@/lib/routes';
import { useUniverseStore } from '@/store/useUniverseStore';
import { MobileNav } from './MobileNav';

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const setSearchOpen = useUniverseStore((s) => s.setSearchOpen);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 border-b border-[var(--glass-border)] bg-[rgba(3,5,10,0.72)] backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 md:px-6">
          <Link href={ROUTES.home} className="shrink-0 focus-visible:outline-none">
            <NeburionLogo size="sm" />
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
            {PRIMARY_NAV_LINKS.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium tracking-[0.04em] transition-colors ${
                    active
                      ? 'bg-[var(--accent-blue)]/18 text-[var(--accent-cyan)] border border-[var(--accent-cyan)]/30'
                      : 'text-[var(--text-secondary)] border border-transparent hover:text-[var(--text-primary)] hover:bg-white/[0.05]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--glass-border)] bg-white/[0.04] px-3 py-1.5 text-xs text-[var(--text-secondary)] hover:border-[var(--glass-border-hover)] hover:text-[var(--text-primary)] transition-colors"
              aria-label="Search astronomical catalogue"
            >
              <Search className="h-3.5 w-3.5 text-[var(--accent-cyan)]" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden md:inline rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full border border-[var(--glass-border)] bg-white/[0.04] text-[var(--text-primary)]"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
