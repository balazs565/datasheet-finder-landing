import { createContext, useContext, useEffect, useState } from 'react';
import type { MotionValue } from 'framer-motion';

export interface DocState {
  /** 0..1 scroll progress across the whole document container. */
  progress: MotionValue<number>;
  /** Whether the 3D page-flip presentation is active (desktop + motion OK). */
  flip: boolean;
  total: number;
  /** Scrolls to sheet `index` (works in both flip and flow mode). */
  goTo: (index: number) => void;
}

export const DocContext = createContext<DocState | null>(null);

export function useDoc(): DocState {
  const ctx = useContext(DocContext);
  if (!ctx) throw new Error('useDoc must be used inside <DocContext.Provider>');
  return ctx;
}

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches,
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    setMatches(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setMatches(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);
  return matches;
}
