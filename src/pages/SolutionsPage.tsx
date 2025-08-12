import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Check, Clock, Cpu, BarChart3, Network } from 'lucide-react';
import HreflangLinks from '@/components/seo/HreflangLinks';
import { useI18n } from '@/i18n/i18n';
import MagneticButton from '@/components/MagneticButton';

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
      'Manual workflows eat 10–20 hrs/week.',
      'Data spread across tools with no glue.',
      'Inconsistent outcomes and human error.',
    ],
    deliverables: [
      'Automated pipelines and approvals.',
      'APIs and webhooks that connect your stack.',
      'Human-in-the-loop safeguards.',
    ],
    timeline: [
      'T0–T2 weeks: discovery → design → build.',
      'Cut cycle times by 40–70%.',
      'Reduce errors to <2%.',
    ],
    stack: [
      'Supabase, PostgreSQL, REST/GraphQL APIs.',
      'Workers, CRON, observability dashboard.',
      'Motion One for UX micro-interactions.',
    ],
  },
  integrations: {
    problems: [
      'Data silos across CRM, billing, support.',
      'Reconciliation and exports are manual.',
      'No shared source of truth.',
    ],
    deliverables: [
      'Unified data model with sync jobs.',
      'Enrichment and deduplication rules.',
      'Zero-downtime migration plan.',
    ],
    timeline: [
      '3–5 weeks phased rollout.',
      'Single source of truth; <1% drift.',
      'BI-ready dataset with lineage.',
    ],
    stack: [
      'ETL jobs, webhooks, idempotent processors.',
      'Warehouse: Postgres/BigQuery/ClickHouse.',
      'Dashboards: Recharts/Metabase.',
    ],
  },
  agents: {
    problems: [
      'Support backlog and slow TTR.',
      'Repetitive internal requests.',
      'Knowledge lives in wikis, not flows.',
    ],
    deliverables: [
      'Agentic assistants for triage and actions.',
      'Retrieval with guardrails and audits.',
      'Escalation to human with full context.',
    ],
    timeline: [
      '2–4 weeks pilot.',
      'Deflect 30–60% of tickets.',
      'First-response <60s; CSAT +15%.',
    ],
    stack: [
      'Vector search, tools/actions, audit trails.',
      'Role-based permissions and redaction.',
      'Observability and feedback loops.',
    ],
  },
  reporting: {
    problems: [
      'KPIs scattered across dashboards.',
      'No trusted weekly operating review.',
      'Hard to attribute impact.',
    ],
    deliverables: [
      'North-star metric trees.',
      'Auto-updated reports and alerts.',
      'Decision-ready views per role.',
    ],
    timeline: [
      '2–3 weeks setup.',
      'Weekly exec review in 30 mins.',
      'Time-to-insight down 50%.',
    ],
    stack: [
      'dbt/SQL models, scheduled jobs, alerts.',
      'Warehouse + charting with Recharts.',
      'Exports to Sheets/Slides.',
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
  const c = contentByTab[tab];

  return (
    <>
      <Helmet>
        <title>{`PRAI Tech — ${t('nav.solutions')}`}</title>
        <meta name="description" content="AI Automations, Integrations, Agentic Assistants, Reporting — tailored to your KPIs." />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={`PRAI Tech — ${t('nav.solutions')}`} />
        <meta property="og:description" content="AI Automations, Integrations, Agentic Assistants, Reporting — tailored to your KPIs." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content="https://prai.tech/placeholder.svg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`PRAI Tech — ${t('nav.solutions')}`} />
        <meta name="twitter:description" content="AI Automations, Integrations, Agentic Assistants, Reporting — tailored to your KPIs." />
        <meta name="twitter:image" content="https://prai.tech/placeholder.svg" />
      </Helmet>
      <HreflangLinks />
      <Navigation />
      <main id="main-content" className="container mx-auto px-6 py-24">
        <h1 className="text-display-1 mb-10">{t('nav.solutions')}</h1>

        <Tabs value={tab} onValueChange={(v) => setTab(v as TabKey)} className="w-full">
          <TabsList className="w-fit mx-auto inline-flex flex-wrap items-center content-center justify-center gap-2 bg-midnight/60 border border-lime/10 rounded-2xl px-2 py-3 md:py-4 min-h-[56px]">
            <TabsTrigger value="automations" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Cpu className="w-4 h-4 mr-2" /> Automations
            </TabsTrigger>
            <TabsTrigger value="integrations" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Network className="w-4 h-4 mr-2" /> Integrations
            </TabsTrigger>
            <TabsTrigger value="agents" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Clock className="w-4 h-4 mr-2" /> Agentic Assistants
            </TabsTrigger>
            <TabsTrigger value="reporting" className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <BarChart3 className="w-4 h-4 mr-2" /> Reporting
            </TabsTrigger>
          </TabsList>

          {/* Single stable layout; only the text changes with the selected tab */}
          <TabsContent value={tab} className="mt-8">
            <div className="grid md:grid-cols-2 gap-6">
              <Section title="Problems we solve">
                <ul className="space-y-2">
                  {c.problems.map((item, i) => (<Bullet key={i}>{item}</Bullet>))}
                </ul>
              </Section>
              <Section title="Deliverables">
                <ul className="space-y-2">
                  {c.deliverables.map((item, i) => (<Bullet key={i}>{item}</Bullet>))}
                </ul>
              </Section>
              <Section title="Timeline & KPIs">
                <ul className="space-y-2">
                  {c.timeline.map((item, i) => (<Bullet key={i}>{item}</Bullet>))}
                </ul>
              </Section>
              <Section title="Stack">
                <ul className="space-y-2">
                  {c.stack.map((item, i) => (<Bullet key={i}>{item}</Bullet>))}
                </ul>
              </Section>
            </div>
          </TabsContent>
        </Tabs>

        <section className="mt-12 rounded-2xl border border-lime/10 p-8 bg-midnight/40 shadow-card flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-display-3">Ready to map KPIs → solutions?</h2>
            <p className="text-slate">We'll scope a thin-slice pilot and ship in 2–4 weeks.</p>
          </div>
          <a href={basePath('/contact')}><MagneticButton>{t('cta.book')}</MagneticButton></a>
        </section>
      </main>
    </>
  );
};

export default SolutionsPage;
