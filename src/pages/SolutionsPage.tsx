import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Check, Clock, Cpu, BarChart3, Network } from 'lucide-react';
import HreflangLinks from '@/components/seo/HreflangLinks';
import { useI18n } from '@/i18n/i18n';
import MagneticButton from '@/components/MagneticButton';
import { useBookingDialog } from '@/components/BookingDialogProvider';
import { motion, AnimatePresence } from 'motion/react';


const Section: React.FC<{
  title: string;
  right?: React.ReactNode;
  accentVar?: 'lime' | 'royal' | 'accent' | 'slate';
  accentKey?: string;
  children: React.ReactNode;
}> = ({ title, right, accentVar = 'lime', accentKey, children }) => (
  <section className="relative rounded-2xl border border-lime/10 p-6 md:p-8 bg-midnight/40 shadow-card card-hover overflow-hidden">
    <AnimatePresence mode="wait">
      <motion.div
        key={accentKey}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        exit={{ scaleX: 0, opacity: 0 }}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
        style={{
          transformOrigin: 'left',
          background: `linear-gradient(90deg, hsl(var(--${accentVar})) 0%, hsl(var(--${accentVar}) / 0.0) 100%)`
        }}
        className="absolute inset-x-0 top-0 h-[2px] rounded-t-2xl"
      />
    </AnimatePresence>
    <div className="flex items-center justify-between gap-3 mb-4">
      <h3 className="text-display-3">{title}</h3>
      {right}
    </div>
    <div className="text-slate space-y-3">{children}</div>
  </section>
);

const Bullet: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <li className="flex items-start gap-3"><Check className="w-5 h-5 text-lime mt-0.5" /> <span>{children}</span></li>
);

// Content map to keep layout fixed and only swap text
const contentByTab = {
  automations: {
    problems: [
      'solutionsPage.automations.problems.0',
      'solutionsPage.automations.problems.1',
      'solutionsPage.automations.problems.2',
    ],
    deliverables: [
      'solutionsPage.automations.deliverables.0',
      'solutionsPage.automations.deliverables.1',
      'solutionsPage.automations.deliverables.2',
    ],
    timeline: [
      'solutionsPage.automations.timeline.0',
      'solutionsPage.automations.timeline.1',
      'solutionsPage.automations.timeline.2',
    ],
    stack: [
      'solutionsPage.automations.stack.0',
      'solutionsPage.automations.stack.1',
      'solutionsPage.automations.stack.2',
    ],
  },
  integrations: {
    problems: [
      'solutionsPage.integrations.problems.0',
      'solutionsPage.integrations.problems.1',
      'solutionsPage.integrations.problems.2',
    ],
    deliverables: [
      'solutionsPage.integrations.deliverables.0',
      'solutionsPage.integrations.deliverables.1',
      'solutionsPage.integrations.deliverables.2',
    ],
    timeline: [
      'solutionsPage.integrations.timeline.0',
      'solutionsPage.integrations.timeline.1',
      'solutionsPage.integrations.timeline.2',
    ],
    stack: [
      'solutionsPage.integrations.stack.0',
      'solutionsPage.integrations.stack.1',
      'solutionsPage.integrations.stack.2',
    ],
  },
  agents: {
    problems: [
      'solutionsPage.agents.problems.0',
      'solutionsPage.agents.problems.1',
      'solutionsPage.agents.problems.2',
    ],
    deliverables: [
      'solutionsPage.agents.deliverables.0',
      'solutionsPage.agents.deliverables.1',
      'solutionsPage.agents.deliverables.2',
    ],
    timeline: [
      'solutionsPage.agents.timeline.0',
      'solutionsPage.agents.timeline.1',
      'solutionsPage.agents.timeline.2',
    ],
    stack: [
      'solutionsPage.agents.stack.0',
      'solutionsPage.agents.stack.1',
      'solutionsPage.agents.stack.2',
    ],
  },
  reporting: {
    problems: [
      'solutionsPage.reporting.problems.0',
      'solutionsPage.reporting.problems.1',
      'solutionsPage.reporting.problems.2',
    ],
    deliverables: [
      'solutionsPage.reporting.deliverables.0',
      'solutionsPage.reporting.deliverables.1',
      'solutionsPage.reporting.deliverables.2',
    ],
    timeline: [
      'solutionsPage.reporting.timeline.0',
      'solutionsPage.reporting.timeline.1',
      'solutionsPage.reporting.timeline.2',
    ],
    stack: [
      'solutionsPage.reporting.stack.0',
      'solutionsPage.reporting.stack.1',
      'solutionsPage.reporting.stack.2',
    ],
  },
} as const;

type TabKey = keyof typeof contentByTab;

const SolutionsPage: React.FC = () => {
  const { pathname } = useLocation();
  const canonical = `https://praitech.io${pathname}`;
  const { t, basePath } = useI18n();
  const meta: Record<TabKey, { label: string; icon: any; classes: string; varName: 'lime' | 'royal' | 'accent' | 'slate' }> = {
    automations: { label: t('solutionsPage.tabs.automations'), icon: Cpu, classes: 'bg-royal/10 border-royal/30 text-royal', varName: 'royal' },
    integrations: { label: t('solutionsPage.tabs.integrations'), icon: Network, classes: 'bg-lime/10 border-lime/30 text-lime', varName: 'lime' },
    agents: { label: t('solutionsPage.tabs.agents'), icon: Clock, classes: 'bg-accent/10 border-accent/30 text-accent', varName: 'accent' },
    reporting: { label: t('solutionsPage.tabs.reporting'), icon: BarChart3, classes: 'bg-slate/15 border-slate/30 text-slate', varName: 'slate' },
  };

  const TabBadge: React.FC<{ tab: TabKey }> = ({ tab }) => {
    const m = meta[tab];
    const IconComp = m.icon;
    return (
      <AnimatePresence mode="wait">
        <motion.span
          key={tab}
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 6 }}
          transition={{ duration: 0.2 }}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-medium ${m.classes}`}
        >
          <IconComp className="w-3.5 h-3.5" />
          <span>{m.label}</span>
        </motion.span>
      </AnimatePresence>
    );
  };

  // Controlled tabs to avoid remounting layout; only text changes
  const [tab, setTab] = useState<TabKey>('automations');
  const booking = useBookingDialog();
  
  // Handle hash navigation
  useEffect(() => {
    const hash = window.location.hash.slice(1) as TabKey;
    if (hash && ['automations', 'integrations', 'agents', 'reporting'].includes(hash)) {
      setTab(hash);
    }
  }, []);
  
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1) as TabKey;
      if (hash && ['automations', 'integrations', 'agents', 'reporting'].includes(hash)) {
        setTab(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);
  const raw = contentByTab[tab];
  const c = {
    problems: raw.problems.map((key) => t(key)),
    deliverables: raw.deliverables.map((key) => t(key)),
    timeline: raw.timeline.map((key) => t(key)),
    stack: raw.stack.map((key) => t(key)),
  };
  
  return (
    <>
      <Helmet>
        <title>{`PRAI Tech — ${t('nav.solutions')}`}</title>
        <meta name="description" content={t('solutionsPage.meta.description')} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={`PRAI Tech — ${t('nav.solutions')}`} />
        <meta property="og:description" content={t('solutionsPage.meta.description')} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content="https://praitech.io/placeholder.svg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`PRAI Tech — ${t('nav.solutions')}`} />
        <meta name="twitter:description" content={t('solutionsPage.meta.description')} />
        <meta name="twitter:image" content="https://praitech.io/placeholder.svg" />
      </Helmet>
      <HreflangLinks />
      <Navigation />
      <main id="main-content" className="container mx-auto px-6 py-24 relative">
        <h1 className="text-display-1 mb-10">{t('nav.solutions')}</h1>

          <Tabs value={tab} onValueChange={(v) => setTab(v as TabKey)} className="w-full">
            <div className="w-full overflow-x-auto mb-4 md:mb-6 no-scrollbar">
              <TabsList className="inline-flex gap-2 w-auto min-w-full bg-midnight/60 border border-lime/10 rounded-2xl p-2 h-auto">
                <TabsTrigger value="automations" className="flex-1 min-w-[140px] min-h-[44px] rounded-xl px-3 py-2 text-sm whitespace-nowrap text-center data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <Cpu className="w-4 h-4 mr-2" /> {t('solutionsPage.tabs.automations')}
                </TabsTrigger>
                <TabsTrigger value="integrations" className="flex-1 min-w-[140px] min-h-[44px] rounded-xl px-3 py-2 text-sm whitespace-nowrap text-center data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <Network className="w-4 h-4 mr-2" /> {t('solutionsPage.tabs.integrations')}
                </TabsTrigger>
                <TabsTrigger value="agents" className="flex-1 min-w-[140px] min-h-[44px] rounded-xl px-3 py-2 text-sm whitespace-nowrap text-center data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <Clock className="w-4 h-4 mr-2" /> {t('solutionsPage.tabs.agents')}
                </TabsTrigger>
                <TabsTrigger value="reporting" className="flex-1 min-w-[140px] min-h-[44px] rounded-xl px-3 py-2 text-sm whitespace-nowrap text-center data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <BarChart3 className="w-4 h-4 mr-2" /> {t('solutionsPage.tabs.reporting')}
                </TabsTrigger>
              </TabsList>
            </div>

          {/* Blocks stay mounted; only list items animate */}
          <TabsContent value={tab} className="mt-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <Section title={t('solutionsPage.sections.problems')} right={<TabBadge tab={tab} />} accentVar={meta[tab].varName} accentKey={`problems-${tab}`}>
                    <ul className="space-y-2">
                      {c.problems.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-lime mt-0.5" />
                          <span className="relative block min-h-[1.25rem]">
                            <AnimatePresence mode="wait">
                              <motion.span
                                key={`${tab}-p-${i}-${item}`}
                                initial={{ opacity: 0, y: 4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1], delay: 0.05 * i }}
                                className="inline-block"
                              >
                                {item}
                              </motion.span>
                            </AnimatePresence>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </Section>
                  <Section title={t('solutionsPage.sections.deliverables')} right={<TabBadge tab={tab} />} accentVar={meta[tab].varName} accentKey={`deliverables-${tab}`}>
                    <ul className="space-y-2">
                      {c.deliverables.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-lime mt-0.5" />
                          <span className="relative block min-h-[1.25rem]">
                            <AnimatePresence mode="wait">
                              <motion.span
                                key={`${tab}-d-${i}-${item}`}
                                initial={{ opacity: 0, y: 4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1], delay: 0.05 * i }}
                                className="inline-block"
                              >
                                {item}
                              </motion.span>
                            </AnimatePresence>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </Section>
                  <Section title={t('solutionsPage.sections.timeline')} right={<TabBadge tab={tab} />} accentVar={meta[tab].varName} accentKey={`timeline-${tab}`}>
                    <ul className="space-y-2">
                      {c.timeline.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-lime mt-0.5" />
                          <span className="relative block min-h-[1.25rem]">
                            <AnimatePresence mode="wait">
                              <motion.span
                                key={`${tab}-t-${i}-${item}`}
                                initial={{ opacity: 0, y: 4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1], delay: 0.05 * i }}
                                className="inline-block"
                              >
                                {item}
                              </motion.span>
                            </AnimatePresence>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </Section>
                  <Section title={t('solutionsPage.sections.stack')} right={<TabBadge tab={tab} />} accentVar={meta[tab].varName} accentKey={`stack-${tab}`}>
                    <ul className="space-y-2">
                      {c.stack.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-lime mt-0.5" />
                          <span className="relative block min-h-[1.25rem]">
                            <AnimatePresence mode="wait">
                              <motion.span
                                key={`${tab}-s-${i}-${item}`}
                                initial={{ opacity: 0, y: 4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1], delay: 0.05 * i }}
                                className="inline-block"
                              >
                                {item}
                              </motion.span>
                            </AnimatePresence>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </Section>
                </div>
          </TabsContent>
        </Tabs>

        <section className="mt-12 rounded-2xl border border-lime/10 p-8 bg-midnight/40 shadow-card flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-display-3">{t('solutionsPage.cta.title')}</h2>
            <p className="text-slate">{t('solutionsPage.cta.subtitle')}</p>
          </div>
          <MagneticButton onClick={booking.open} className="w-full sm:w-auto">{t('cta.book')}</MagneticButton>
        </section>
      </main>
    </>
  );
};

export default SolutionsPage;
