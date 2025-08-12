import { useEffect, useRef } from 'react';
import { animate } from 'motion';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

interface Options {
  maxTilt?: number; // degrees
  scale?: number; // media scale on hover
  parallax?: number; // px translate for media
}

export function useParallaxTilt<T extends HTMLElement = HTMLDivElement, U extends HTMLElement = HTMLImageElement>({
  maxTilt = 8,
  scale = 1.04,
  parallax = 10,
}: Options = {}) {
  const containerRef = useRef<T | null>(null);
  const mediaRef = useRef<U | null>(null);

  useEffect(() => {
    const el = containerRef.current as HTMLElement | null;
    const media = mediaRef.current as HTMLElement | null;
    if (!el || prefersReducedMotion()) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5; // -0.5..0.5
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      const rx = (+py * maxTilt).toFixed(2);
      const ry = (-px * maxTilt).toFixed(2);
      animate(el, { transform: `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg)` } as any, { duration: 0.2 });
      if (media) {
        const tx = (px * parallax).toFixed(2);
        const ty = (py * parallax).toFixed(2);
        animate(media, { transform: `translate(${tx}px, ${ty}px) scale(${scale})` } as any, { duration: 0.2 });
      }
    };

    const onLeave = () => {
      animate(el, { transform: 'perspective(800px) rotateX(0deg) rotateY(0deg)' } as any, { duration: 0.3 });
      if (media) animate(media, { transform: 'translate(0px, 0px) scale(1)' } as any, { duration: 0.3 });
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [maxTilt, scale, parallax]);

  return { containerRef, mediaRef } as const;
}
