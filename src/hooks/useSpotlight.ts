import { useMemo, useCallback } from 'react';

export function useSpotlight() {
  const prefersReduced = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    []
  );

  return useCallback((e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    (e.currentTarget as HTMLElement).style.setProperty('--mx', `${mx}px`);
    (e.currentTarget as HTMLElement).style.setProperty('--my', `${my}px`);
  }, [prefersReduced]);
}

export default useSpotlight;
