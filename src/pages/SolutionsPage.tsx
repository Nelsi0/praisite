import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Check, Clock, Cpu, BarChart3, Network } from 'lucide-react';
import HreflangLinks from '@/components/seo/HreflangLinks';
import { useI18n } from '@/i18n/i18n';
import MagneticButton from '@/components/MagneticButton';
import { useBookingDialog } from '@/components/BookingDialogProvider';


const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className="rounded-2xl border border-lime/10 p-6 md:p-8 bg-midnight/40 shadow-card card-hover">
    <h3 className="text-display-3 mb-4">{title}</h3>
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
  const canonical = `https://prai.tech${pathname}`;
  const { t, basePath } = useI18n();

  // Controlled tabs to avoid remounting layout; only text changes
  const [tab, setTab] = useState<TabKey>('automations');
  const booking = useBookingDialog();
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
        <meta property="og:image" content="https://prai.tech/placeholder.svg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`PRAI Tech — ${t('nav.solutions')}`} />
        <meta name="twitter:description" content={t('solutionsPage.meta.description')} />
        <meta name="twitter:image" content="https://prai.tech/placeholder.svg" />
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

          {/* Single stable layout; only the text changes with the selected tab */}
          <TabsContent value={tab} className="mt-8">
            <div className="grid md:grid-cols-2 gap-6">
              <Section title={t('solutionsPage.sections.problems')}>
                <ul className="space-y-2">
                  {c.problems.map((item, i) => (<Bullet key={i}>{item}</Bullet>))}
                </ul>
              </Section>
              <Section title={t('solutionsPage.sections.deliverables')}>
                <ul className="space-y-2">
                  {c.deliverables.map((item, i) => (<Bullet key={i}>{item}</Bullet>))}
                </ul>
              </Section>
              <Section title={t('solutionsPage.sections.timeline')}>
                <ul className="space-y-2">
                  {c.timeline.map((item, i) => (<Bullet key={i}>{item}</Bullet>))}
                </ul>
              </Section>
              <Section title={t('solutionsPage.sections.stack')}>
                <ul className="space-y-2">
                  {c.stack.map((item, i) => (<Bullet key={i}>{item}</Bullet>))}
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
