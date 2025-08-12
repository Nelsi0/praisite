import { useEffect } from 'react';
import { animate, inView } from 'motion';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Apply scroll-linked reveal to any element with [data-reveal]
// data-reveal="up|down|left|right" and optional data-reveal-delay (ms)
export function useScrollReveal() {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const cleanupFns: Array<() => void> = [];

    const els = document.querySelectorAll<HTMLElement>('[data-reveal]');
    els.forEach((el) => {
      const dir = el.getAttribute('data-reveal') || 'up';
      const delay = parseInt(el.getAttribute('data-reveal-delay') || '0', 10) || 0;

      const from: Partial<CSSStyleDeclaration> = { opacity: '0' };
      if (dir === 'up') from.transform = 'translateY(12px)';
      if (dir === 'down') from.transform = 'translateY(-12px)';
      if (dir === 'left') from.transform = 'translateX(12px)';
      if (dir === 'right') from.transform = 'translateX(-12px)';

      Object.assign(el.style, from);

      const stop = inView(el, () => {
        animate(
          el,
          { opacity: [0, 1], transform: 'translate(0,0)' } as any,
          { duration: 0.5, delay: delay / 1000 }
        );
        // run once
        return (stopInner?: any) => stopInner && stopInner();
      });

      cleanupFns.push(() => stop && (stop as any)());
    });

    return () => {
      cleanupFns.forEach((fn) => fn());
    };
  }, []);
}
