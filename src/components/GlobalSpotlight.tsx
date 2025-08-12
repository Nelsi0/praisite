import React from 'react';
import { useLocation } from 'react-router-dom';

const GlobalSpotlight: React.FC = () => {
  const { pathname } = useLocation();
  const disabled = /^\/(en|ru|ua)$/.test(pathname);

  React.useEffect(() => {
    if (disabled) return;
    const root = document.documentElement;
    let raf = 0;
    let x = Math.round(window.innerWidth / 2);
    let y = Math.round(window.innerHeight / 2);

    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    const prefersReduced = mql.matches;

    const setVars = () => {
      root.style.setProperty('--mx', `${x}px`);
      root.style.setProperty('--my', `${y}px`);
      raf = 0;
    };

    const onMove = (e: MouseEvent) => {
      if (prefersReduced) return;
      x = e.clientX;
      y = e.clientY;
      if (!raf) raf = requestAnimationFrame(setVars);
    };

    const onTouch = (e: TouchEvent) => {
      if (prefersReduced) return;
      const t = e.touches[0];
      if (!t) return;
      x = t.clientX;
      y = t.clientY;
      if (!raf) raf = requestAnimationFrame(setVars);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchmove', onTouch, { passive: true });
    // Initialize to center
    setVars();

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onTouch);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [disabled]);

  if (disabled) return null;
  return <div aria-hidden className="spotlight-screen" />;
};

export default GlobalSpotlight;
