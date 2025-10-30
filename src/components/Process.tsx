import React, { useEffect, useRef } from 'react';
import { animate } from 'motion';
import { Search, Palette, Code, Link, RotateCw } from 'lucide-react';
import { useI18n } from '@/i18n/i18n';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useBookingDialog } from '@/components/BookingDialogProvider';
const Process = () => {
  const { t } = useI18n();
  const booking = useBookingDialog();
  const steps = [
    {
      icon: Search,
      title: t('process.steps.discover.title'),
      description: t('process.steps.discover.desc'),
      details: [
        t('process.steps.discover.details.0'),
        t('process.steps.discover.details.1'),
        t('process.steps.discover.details.2'),
        t('process.steps.discover.details.3'),
      ]
    },
    {
      icon: Palette,
      title: t('process.steps.design.title'),
      description: t('process.steps.design.desc'),
      details: [
        t('process.steps.design.details.0'),
        t('process.steps.design.details.1'),
        t('process.steps.design.details.2'),
        t('process.steps.design.details.3'),
      ]
    },
    {
      icon: Code,
      title: t('process.steps.build.title'),
      description: t('process.steps.build.desc'),
      details: [
        t('process.steps.build.details.0'),
        t('process.steps.build.details.1'),
        t('process.steps.build.details.2'),
        t('process.steps.build.details.3'),
      ]
    },
    {
      icon: Link,
      title: t('process.steps.integrate.title'),
      description: t('process.steps.integrate.desc'),
      details: [
        t('process.steps.integrate.details.0'),
        t('process.steps.integrate.details.1'),
        t('process.steps.integrate.details.2'),
        t('process.steps.integrate.details.3'),
      ]
    },
    {
      icon: RotateCw,
      title: t('process.steps.iterate.title'),
      description: t('process.steps.iterate.desc'),
      details: [
        t('process.steps.iterate.details.0'),
        t('process.steps.iterate.details.1'),
        t('process.steps.iterate.details.2'),
        t('process.steps.iterate.details.3'),
      ]
    }
  ];

  const highlightRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = () =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    const el = highlightRef.current;
    if (!el || prefersReducedMotion()) return;
    const controls = animate(
      el,
      { transform: ['translateX(-30%)', 'translateX(130%)'] } as any,
      { duration: 4, repeat: Infinity }
    );
    return () => { try { (controls as any)?.cancel?.(); } catch {} };
  }, []);

  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-4 space-x-2">
            <div className="text-lime text-xl">[</div>
            <span className="text-slate text-sm font-mono tracking-wider">{t('process.badge')}</span>
            <div className="text-lime text-xl">]</div>
          </div>
          <h2 className="text-display-2 mb-6">
            {t('process.title')}
          </h2>
          <p className="text-xl text-slate max-w-2xl mx-auto">
            {t('process.subtitle')}
          </p>
        </div>

        <div className="relative overflow-hidden">
          <div
            ref={highlightRef}
            aria-hidden
            className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-lime/15 to-transparent blur-md -z-20"
          />
          <div className="grid lg:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <div key={index} data-reveal="up" data-reveal-delay={`${index * 100}`} className="relative group">
                {/* Soft glow effect on hover - multiple layers for ultra-smooth fade */}
                <div className="absolute -inset-16 opacity-0 group-hover:opacity-100 blur-3xl transition-all duration-500 pointer-events-none" style={{ background: 'radial-gradient(ellipse 80% 60% at center, rgba(152, 244, 67, 0.12) 0%, rgba(152, 244, 67, 0.06) 30%, rgba(152, 244, 67, 0.02) 50%, transparent 70%)' }}></div>
                
                {/* Step Number */}
                <div className="relative flex items-center justify-center w-12 h-12 rounded-full bg-lime/10 mx-auto mb-6 transition-colors group-hover:bg-lime/15">
                  <span className="text-lime font-bold text-sm">{index + 1}</span>
                </div>

                {/* Icon */}
                <div className="relative flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-slate/10 to-slate/5 mx-auto mb-4 transition-colors group-hover:from-lime/10 group-hover:to-lime/5">
                  <step.icon className="w-8 h-8 text-slate transition-colors group-hover:text-lime" />
                </div>

                {/* Content */}
                <div className="relative text-center">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-lime transition-colors">{step.title}</h3>
                  <p className="text-slate text-sm leading-[1.7] mb-4 tracking-wide">{step.description}</p>
                  
                  {/* Details */}
                  <ul className="space-y-1">
                    {step.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="text-xs text-slate/70">
                        • {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onClick={booking.open}
                  className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-lime/10 border border-lime/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-midnight"
                  aria-label={t('process.cta')}
                >
                  <div className="w-2 h-2 rounded-full bg-lime animate-pulse"></div>
                  <span className="text-lime text-sm font-medium">{t('process.cta')}</span>
                </button>
              </TooltipTrigger>
              <TooltipContent>
                <p>{t('process.ctaTooltip')}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>
    </section>
  );
};

export default Process;