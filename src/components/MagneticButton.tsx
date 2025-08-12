import React, { useEffect, useRef } from 'react';
import { Button, ButtonProps } from '@/components/ui/button';
import { animate } from 'motion';

interface MagneticButtonProps extends ButtonProps {
  intensity?: number; // 0-1
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const MagneticButton: React.FC<MagneticButtonProps> = ({ intensity = 0.15, children, ...props }) => {
  const ref = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - rect.left - rect.width / 2;
      const relY = e.clientY - rect.top - rect.height / 2;
      const tx = Math.max(Math.min(relX * intensity * 0.2, 8), -8);
      const ty = Math.max(Math.min(relY * intensity * 0.2, 8), -8);
      animate(
        el,
        { transform: `translate(${tx}px, ${ty}px)`, boxShadow: 'var(--shadow-glow-hover)' } as any,
        { duration: 0.2 }
      );
    };

    const onLeave = () => {
      animate(el, { transform: 'translate(0px, 0px)', boxShadow: 'var(--shadow-glow)' } as any, { duration: 0.3 });
    };

    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [intensity]);

  return (
    <Button ref={ref} variant="primary" {...props}>
      {children}
    </Button>
  );
};

export default MagneticButton;