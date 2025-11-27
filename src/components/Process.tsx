import React, { useEffect, useRef } from 'react';
import { animate } from 'motion';
import { useI18n } from '@/i18n/i18n';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useBookingDialog } from '@/components/BookingDialogProvider';
const Process = () => {
  const { t } = useI18n();
  const booking = useBookingDialog();
  const steps = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-slate group-hover:text-lime transition-colors">
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.3-4.3"></path>
        </svg>
      ),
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
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-slate group-hover:text-lime transition-colors">
          <circle cx="13.5" cy="6.5" r=".5" fill="currentColor"></circle>
          <circle cx="17.5" cy="10.5" r=".5" fill="currentColor"></circle>
          <circle cx="8.5" cy="7.5" r=".5" fill="currentColor"></circle>
          <circle cx="6.5" cy="12.5" r=".5" fill="currentColor"></circle>
          <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"></path>
        </svg>
      ),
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
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-slate group-hover:text-lime transition-colors">
          <polyline points="16 18 22 12 16 6"></polyline>
          <polyline points="8 6 2 12 8 18"></polyline>
        </svg>
      ),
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
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-slate group-hover:text-lime transition-colors">
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
        </svg>
      ),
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
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-slate group-hover:text-lime transition-colors">
          <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"></path>
          <path d="M21 3v5h-5"></path>
        </svg>
      ),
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
      <div className="container mx-auto px-6 max-w-7xl">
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
              <div key={index} data-reveal="up" data-reveal-delay={`${index * 100}`} className="relative group hover:shadow-[0_0_25px_rgba(152,244,67,0.2)] hover:bg-gradient-to-br hover:from-lime/5 hover:to-transparent hover:border-lime/40 transition-all duration-300 rounded-lg p-6 border border-transparent">
                {/* Step Number */}
                <div className="relative flex items-center justify-center w-12 h-12 rounded-full bg-lime/10 mx-auto mb-6 transition-colors group-hover:bg-lime/15">
                  <span className="text-lime font-bold text-sm">{index + 1}</span>
                </div>

                {/* Icon */}
                <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-slate/10 to-slate/5 mx-auto mb-4 group-hover:from-lime/10 group-hover:to-lime/5 transition-colors">
                  {step.icon}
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