import React, { useEffect, useRef } from 'react';
import { Button, ButtonProps } from '@/components/ui/button';
import { animate } from 'motion';
import { cn } from '@/lib/utils';

interface MagneticButtonProps extends ButtonProps {
  intensity?: number; // 0-1
  hoverScale?: number; // scale factor on hover (e.g., 1.04)
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const MagneticButton: React.FC<MagneticButtonProps> = ({ intensity = 0.15, hoverScale = 1.05, children, className, ...props }) => {
  const ref = useRef<HTMLButtonElement | null>(null);
  const isReducedMotion = prefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || isReducedMotion) return;

    const onEnter = () => {
      animate(el, { transform: `translate(0px, 0px) scale(${hoverScale})`, boxShadow: 'var(--shadow-glow-hover)' } as any, { duration: 0.2 });
    };

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - rect.left - rect.width / 2;
      const relY = e.clientY - rect.top - rect.height / 2;
      const tx = Math.max(Math.min(relX * intensity * 0.2, 8), -8);
      const ty = Math.max(Math.min(relY * intensity * 0.2, 8), -8);
      animate(
        el,
        { transform: `translate(${tx}px, ${ty}px) scale(${hoverScale})`, boxShadow: 'var(--shadow-glow-hover)' } as any,
        { duration: 0.2 }
      );
    };

    const onLeave = () => {
      animate(el, { transform: 'translate(0px, 0px) scale(1)', boxShadow: 'var(--shadow-glow)' } as any, { duration: 0.25 });
    };

    el.addEventListener('mouseenter', onEnter);
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    return () => {
      el.removeEventListener('mouseenter', onEnter);
      el.removeEventListener('mousemove', onMove);
      el.removeEventListener('mouseleave', onLeave);
    };
  }, [intensity, hoverScale, isReducedMotion]);

  return (
    <Button
      ref={ref}
      variant="primary"
      {...props}
      className={cn(isReducedMotion ? "hover:scale-[1.05] duration-200" : "magnetic-button-no-hover", className)}
    >
      {children}
    </Button>
  );
};

export default MagneticButton;