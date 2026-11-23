'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useThemeStore } from '@/lib/stores/theme-store';

export function useKeyboardShortcuts() {
  const router = useRouter();
  const { theme, setTheme } = useThemeStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore while typing, and never hijack browser/OS combos (Cmd+P, Cmd+T, Ctrl+H…)
      const target = e.target as HTMLElement | null;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        target?.isContentEditable ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey
      ) {
        return;
      }

      // Simple key shortcuts
      switch (e.key) {
        case 'h': // Home
          router.push('/');
          break;
        case 'p': // Projects
          router.push('/projects');
          break;
        case 't': // Toggle theme
          const nextTheme = theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light';
          setTheme(nextTheme);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [router, theme, setTheme]);
}
