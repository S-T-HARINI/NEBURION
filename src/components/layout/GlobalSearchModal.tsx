'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, X, ArrowUpRight, Sparkles } from 'lucide-react';
import { CATEGORY_LABELS, CELESTIAL_OBJECTS } from '@/data';
import { searchCatalogue } from '@/lib/catalogue/search';
import { ROUTES } from '@/lib/routes';
import { useUniverseStore } from '@/store/useUniverseStore';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';

export function GlobalSearchModal() {
  const router = useRouter();
  const searchOpen = useUniverseStore((s) => s.searchOpen);
  const setSearchOpen = useUniverseStore((s) => s.setSearchOpen);
  const [query, setQuery] = useState('');

  useKeyboardShortcuts({
    onSearch: () => setSearchOpen(!searchOpen),
    onEscape: () => setSearchOpen(false),
  });

  const results = useMemo(() => {
    return searchCatalogue(CELESTIAL_OBJECTS, { query, sortBy: 'featured' }).slice(0, 10);
  }, [query]);

  const handleSelect = (slug: string) => {
    setSearchOpen(false);
    setQuery('');
    router.push(ROUTES.object(slug));
  };

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-md"
          onClick={() => setSearchOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.18 }}
            className="glass-panel-strong w-full max-w-2xl overflow-hidden rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[var(--glass-border)] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[var(--accent-cyan)]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search planets, black holes, nebulae, exoplanets, missions..."
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
                aria-label="Search celestial objects"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-white/10 hover:text-white"
                aria-label="Close search"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-2">
              {results.length === 0 ? (
                <div className="py-10 text-center text-sm text-[var(--text-muted)]">
                  No astronomical records matched &ldquo;{query}&rdquo;.
                </div>
              ) : (
                <div className="space-y-1">
                  {results.map((obj) => (
                    <button
                      key={obj.id}
                      type="button"
                      onClick={() => handleSelect(obj.slug)}
                      className="flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-white/[0.06]"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className="h-2.5 w-2.5 shrink-0 rounded-full"
                            style={{ backgroundColor: obj.visualProfile.primaryColor }}
                          />
                          <span className="truncate text-sm font-medium text-[var(--text-primary)]">
                            {obj.name}
                          </span>
                          {obj.designation && (
                            <span className="hidden sm:inline truncate font-mono text-[10px] text-[var(--text-muted)]">
                              {obj.designation}
                            </span>
                          )}
                          {obj.featured && (
                            <Sparkles className="h-3 w-3 shrink-0 text-[var(--accent-gold)]" />
                          )}
                        </div>
                        <p className="mt-0.5 truncate text-xs text-[var(--text-secondary)]">
                          {obj.subtitle}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="rounded-full border border-[var(--glass-border)] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                          {CATEGORY_LABELS[obj.category]}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
