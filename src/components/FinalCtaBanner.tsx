import React, { useEffect, useRef } from 'react';
import { animate } from 'motion';
import MagneticButton from '@/components/MagneticButton';
import { ArrowRight } from 'lucide-react';
import { useI18n } from '@/i18n/i18n';
import { useBookingDialog } from '@/components/BookingDialogProvider';

const FinalCtaBanner: React.FC = () => {
  const glowRef = useRef<HTMLDivElement>(null);
  const { basePath, t } = useI18n();
  const booking = useBookingDialog();

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;
    const controls = animate(
      el,
      { opacity: [0.2, 0.5, 0.2] } as any,
      { duration: 5, repeat: Infinity }
    );
    return () => { try { (controls as any)?.cancel?.(); } catch {} };
  }, []);

  return (
    <section className="relative py-20">
      <div ref={glowRef} className="absolute inset-0 bg-gradient-to-b from-lime/10 to-transparent blur-2xl -z-10" aria-hidden />
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="rounded-2xl border border-lime/15 bg-midnight/60 shadow-card p-10 md:p-14 text-center relative overflow-hidden">
          <div className="absolute left-6 top-6 text-lime text-2xl" aria-hidden>[</div>
          <div className="absolute right-6 bottom-6 text-lime text-2xl" aria-hidden>]</div>
          <h2 className="text-display-2 mb-4">
            <span className="text-white">{t('finalCta.title.part1')}</span> <span className="text-gradient-lime text-glow-lime pulse">{t('finalCta.title.part2')}</span>?
          </h2>
          <p className="text-slate max-w-2xl mx-auto mb-8">{t('finalCta.subtitle')}</p>
          <MagneticButton onClick={booking.open} variant="primary" size="lg" className="group w-full sm:w-auto whitespace-normal sm:whitespace-nowrap">
            {t('cta.book')}
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
};

export default FinalCtaBanner;
