import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { animate, inView } from 'motion';
import { Link } from 'react-router-dom';
import { useI18n } from '@/i18n/i18n';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

interface CaseStudyCardProps {
  title: string;
  subtitle: string;
  kpi: string;
  slug?: string;
}

const CaseStudyCard: React.FC<CaseStudyCardProps> = ({ title, subtitle, kpi, slug }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { basePath, t } = useI18n();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!prefersReducedMotion()) {
      // Reveal on scroll
      const stop = inView(el, () => {
        animate(el, { opacity: [0, 1], transform: 'scale(1)' } as any, { duration: 0.5 });
        return undefined;
      });

      // Hover tilt
      const onMove = (e: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) / rect.width; // -0.5..0.5
        const dy = (e.clientY - cy) / rect.height;
        const rx = dy * -6; // rotateX
        const ry = dx * 6; // rotateY
        el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
        el.style.boxShadow = '0 10px 30px -10px hsl(var(--primary) / 0.25)';
      };
      const onLeave = () => {
        el.style.transform = 'rotateX(0) rotateY(0)';
        el.style.boxShadow = 'var(--shadow-glow)';
      };

      el.addEventListener('mousemove', onMove);
      el.addEventListener('mouseleave', onLeave);
      return () => {
        stop && (stop as any)();
        el.removeEventListener('mousemove', onMove);
        el.removeEventListener('mouseleave', onLeave);
      };
    }
  }, []);

  return (
    <div
      ref={ref}
      className="relative p-6 rounded-2xl border border-lime/10 bg-gradient-to-br from-slate/10 to-slate/5"
      style={{ transform: 'scale(0.98)', opacity: 0 }}
    >
      <div className="mb-6">
        <div className="text-slate text-sm">{subtitle}</div>
        <h3 className="text-white text-xl font-semibold mt-1 break-words text-pretty">{title}</h3>
      </div>
      <div className="flex items-center justify-between">
        <div>
          <div className="text-slate text-xs">{t('cases.outcome')}</div>
          <div className="text-lime text-lg font-semibold break-words">{kpi}</div>
        </div>
        {slug ? (
          <Link to={basePath(`/case-studies/${slug}`)} className="inline-flex items-center text-royal hover:text-lime transition-colors group" aria-label={`${t('cases.read')}: ${title}`}>
            {t('cases.read')}
            <ArrowRight className="ml-1 transition-transform group-hover:translate-x-1" size={16} />
          </Link>
        ) : (
          <span className="inline-flex items-center text-royal/60 cursor-default">
            {t('cases.read')}
            <ArrowRight className="ml-1" size={16} />
          </span>
        )}
      </div>

      {/* Glow rim */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-royal/10 group-hover:ring-royal/40" />
    </div>
  );
};

export default CaseStudyCard;
