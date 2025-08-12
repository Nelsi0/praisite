import React, { useEffect, useState } from 'react';

interface ReadingProgressProps {
  targetRef: React.RefObject<HTMLElement>;
}

const clamp = (n: number, min = 0, max = 1) => Math.max(min, Math.min(max, n));

const ReadingProgress: React.FC<ReadingProgressProps> = ({ targetRef }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = targetRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const passed = Math.min(Math.max(-rect.top, 0), total);
      const p = total > 0 ? passed / total : 0;
      setProgress(clamp(p));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [targetRef]);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-transparent" aria-hidden>
      <div
        className="h-full bg-gradient-to-r from-lime-500/80 to-royal-500/80 transition-[width] duration-150"
        style={{ width: `${progress * 100}%` }}
      />
    </div>
  );
};

export default ReadingProgress;
