import React, { useEffect, useRef } from 'react';
import { animate, inView } from 'motion';
import { useI18n } from '@/i18n/i18n';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

interface Row {
  label: string;
  before: string | number;
  after: string | number;
  unit?: string;
}

const rows: Row[] = [
  { label: 'pains.rows.leadResponse', before: 24, after: 2, unit: 'pains.units.h_to_m' },
  { label: 'pains.rows.manualTasks', before: 120, after: 0, unit: 'pains.units.per_day' },
  { label: 'pains.rows.deployment', before: 3, after: 2, unit: 'pains.units.wk_to_day' },
  { label: 'pains.rows.costPerTicket', before: 12, after: 2, unit: 'pains.units.currency' },
  { label: 'pains.rows.timeToInsight', before: 48, after: 1, unit: 'pains.units.h' },
];

const PainsSolutionsMapper: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { t } = useI18n();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    // Animate each row when in view
    const stops: Array<() => void> = [];

    el.querySelectorAll<HTMLElement>('[data-row]').forEach((row, idx) => {
      const beforeEl = row.querySelector<HTMLElement>('[data-before]');
      const afterEl = row.querySelector<HTMLElement>('[data-after]');
      const barEl = row.querySelector<HTMLElement>('[data-bar]');

      const stop = inView(row, () => {
        if (!prefersReducedMotion()) {
          // fade from slate to lime for AFTER
          beforeEl && animate(beforeEl, { opacity: [1, 0.5] }, { duration: 0.5 });
          afterEl && animate(afterEl, { opacity: [0.6, 1] }, { duration: 0.5, delay: 0.1 });
          barEl && animate(barEl, { width: ['0%', '100%'] }, { duration: 0.8 });
        }

        // Count-up number for AFTER when numeric
        const target = afterEl?.getAttribute('data-target');
        if (afterEl && target) {
          const end = parseFloat(target);
          const start = parseFloat(beforeEl?.getAttribute('data-target') || '0');
          const obj = { v: start };
          animate(obj, { v: end }, {
            duration: 0.8,
            easing: 'ease-out' as any,
            update: (latest) => {
              afterEl.textContent = Math.round(latest.v).toString();
            },
          } as any);
        }

        return undefined;
      }, { margin: '-20% 0px -20% 0px' } as any);

      stops.push(() => stop && (stop as any)());
    });

    return () => stops.forEach((s) => s());
  }, []);

  const getTooltipKey = (unit: string): string | null => {
    if (unit === 'pains.units.h_to_m') return 'pains.units.h_to_m_tooltip';
    if (unit === 'pains.units.wk_to_day') return 'pains.units.wk_to_day_tooltip';
    if (unit === 'pains.units.h') return 'pains.units.h_tooltip';
    return null;
  };

  const getLabelTooltipKey = (label: string): string | null => {
    if (label === 'pains.rows.leadResponse') return 'pains.rows.leadResponse_tooltip';
    if (label === 'pains.rows.manualTasks') return 'pains.rows.manualTasks_tooltip';
    if (label === 'pains.rows.deployment') return 'pains.rows.deployment_tooltip';
    if (label === 'pains.rows.costPerTicket') return 'pains.rows.costPerTicket_tooltip';
    if (label === 'pains.rows.timeToInsight') return 'pains.rows.timeToInsight_tooltip';
    return null;
  };

  return (
    <section className="py-24" aria-label="Pains to Solutions mapper">
      <TooltipProvider>
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="mb-10 text-center">
          <div className="flex items-center justify-center space-x-2 mb-3">
            <div className="text-lime">[</div>
            <span className="text-slate text-sm font-mono tracking-wider">{t('pains.badge')}</span>
            <div className="text-lime">]</div>
          </div>
            <h2 className="text-display-2 text-white text-center">{t('pains.title')}</h2>
          </div>

          <div ref={sectionRef} className="grid gap-4">
          {rows.map((r, i) => (
            <article key={i} data-row className="relative overflow-hidden rounded-2xl border border-lime/10 bg-midnight">
              {/* Progress bar */}
              <div className="absolute inset-y-0 left-0 w-0 bg-lime/10" data-bar aria-hidden></div>

              <div className="relative z-10 grid grid-cols-12 gap-4 p-5 md:p-6">
                <div className="col-span-12 md:col-span-4 flex items-center">
                  {(() => {
                    const labelTip = getLabelTooltipKey(r.label);
                    if (labelTip) {
                      return (
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <span className="text-slate text-sm md:text-base cursor-help">{t(r.label)}</span>
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>{t(labelTip)}</p>
                          </TooltipContent>
                        </Tooltip>
                      );
                    }
                    return <span className="text-slate text-sm md:text-base">{t(r.label)}</span>;
                  })()}
                </div>
                <div className="col-span-6 md:col-span-4">
                  <div className="text-slate/80 text-sm">{t('pains.before')}</div>
                  <div className="flex items-baseline space-x-2">
                    <span data-before data-target={typeof r.before === 'number' ? String(r.before) : undefined} className="text-2xl md:text-3xl font-semibold text-slate">
                      {typeof r.before === 'number' ? r.before : r.before}
                    </span>
                    {r.unit && (() => {
                      const tooltipKey = getTooltipKey(r.unit);
                      if (tooltipKey) {
                        return (
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <span className="text-slate/60 text-sm cursor-help">{t(r.unit)}</span>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>{t(tooltipKey)}</p>
                            </TooltipContent>
                          </Tooltip>
                        );
                      }
                      return <span className="text-slate/60 text-sm">{t(r.unit)}</span>;
                    })()}
                  </div>
                </div>
                <div className="col-span-6 md:col-span-4">
                  <div className="text-lime/80 text-sm">{t('pains.after')}</div>
                  <div className="flex items-baseline space-x-2">
                    <span data-after data-target={typeof r.after === 'number' ? String(r.after) : undefined} className="text-2xl md:text-3xl font-semibold text-lime">
                      {typeof r.after === 'number' ? r.after : r.after}
                    </span>
                    {r.unit && (() => {
                      const tooltipKey = getTooltipKey(r.unit);
                      if (tooltipKey) {
                        return (
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <span className="text-lime/70 text-sm cursor-help">{t(r.unit)}</span>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>{t(tooltipKey)}</p>
                            </TooltipContent>
                          </Tooltip>
                        );
                      }
                      return <span className="text-lime/70 text-sm">{t(r.unit)}</span>;
                    })()}
                  </div>
                </div>
              </div>
            </article>
          ))}
          </div>
        </div>
      </TooltipProvider>
    </section>
  );
};

export default PainsSolutionsMapper;
