'use client';

import { useEffect } from 'react';

interface ShortcutHandlers {
  onSearch?: () => void;
  onEscape?: () => void;
  onTogglePlay?: () => void;
  onResetOverview?: () => void;
}

export function useKeyboardShortcuts(handlers: ShortcutHandlers): void {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isInput =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        handlers.onSearch?.();
        return;
      }

      if (event.key === 'Escape') {
        handlers.onEscape?.();
        return;
      }

      if (isInput) return;

      if (event.key === ' ' && handlers.onTogglePlay) {
        event.preventDefault();
        handlers.onTogglePlay();
      } else if (event.key.toLowerCase() === 'r' && handlers.onResetOverview) {
        handlers.onResetOverview();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handlers]);
}
