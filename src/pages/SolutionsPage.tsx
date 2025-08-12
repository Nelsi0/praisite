
import React from 'react';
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

const SolutionsPage: React.FC = () => {
  const { pathname } = useLocation();
  const canonical = `https://prai.tech${pathname}`;
  const { t, basePath } = useI18n();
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

        <Tabs defaultValue="automations" className="w-full">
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

          <TabsContent value="automations" className="mt-8 grid md:grid-cols-2 gap-6">
            <Section title="Problems we solve">
              <ul className="space-y-2">
                <Bullet>Manual workflows eat 10–20 hrs/week.</Bullet>
                <Bullet>Data spread across tools with no glue.</Bullet>
                <Bullet>Inconsistent outcomes and human error.</Bullet>
              </ul>
            </Section>
            <Section title="Deliverables">
              <ul className="space-y-2">
                <Bullet>Automated pipelines and approvals.</Bullet>
                <Bullet>APIs and webhooks that connect your stack.</Bullet>
                <Bullet>Human-in-the-loop safeguards.</Bullet>
              </ul>
            </Section>
            <Section title="Timeline & KPIs">
              <ul className="space-y-2">
                <Bullet>T0–T2 weeks: discovery → design → build.</Bullet>
                <Bullet>Cut cycle times by 40–70%.</Bullet>
                <Bullet>Reduce errors to &lt;2%.</Bullet>
              </ul>
            </Section>
            <Section title="Stack">
              <ul className="space-y-2">
                <Bullet>Supabase, PostgreSQL, REST/GraphQL APIs.</Bullet>
                <Bullet>Workers, CRON, observability dashboard.</Bullet>
                <Bullet>Motion One for UX micro-interactions.</Bullet>
              </ul>
            </Section>
          </TabsContent>

          <TabsContent value="integrations" className="mt-8 grid md:grid-cols-2 gap-6">
            <Section title="Problems">
              <ul className="space-y-2">
                <Bullet>Data silos across CRM, billing, support.</Bullet>
                <Bullet>Reconciliation and exports are manual.</Bullet>
                <Bullet>No shared source of truth.</Bullet>
              </ul>
            </Section>
            <Section title="Deliverables">
              <ul className="space-y-2">
                <Bullet>Unified data model with sync jobs.</Bullet>
                <Bullet>Enrichment and deduplication rules.</Bullet>
                <Bullet>Zero-downtime migration plan.</Bullet>
              </ul>
            </Section>
            <Section title="Timeline & KPIs">
              <ul className="space-y-2">
                <Bullet>3–5 weeks phased rollout.</Bullet>
                <Bullet>Single source of truth; &lt;1% drift.</Bullet>
                <Bullet>BI-ready dataset with lineage.</Bullet>
              </ul>
            </Section>
            <Section title="Stack">
              <ul className="space-y-2">
                <Bullet>ETL jobs, webhooks, idempotent processors.</Bullet>
                <Bullet>Warehouse: Postgres/BigQuery/ClickHouse.</Bullet>
                <Bullet>Dashboards: Recharts/Metabase.</Bullet>
              </ul>
            </Section>
          </TabsContent>

          <TabsContent value="agents" className="mt-8 grid md:grid-cols-2 gap-6">
            <Section title="Problems">
              <ul className="space-y-2">
                <Bullet>Support backlog and slow TTR.</Bullet>
                <Bullet>Repetitive internal requests.</Bullet>
                <Bullet>Knowledge lives in wikis, not flows.</Bullet>
              </ul>
            </Section>
            <Section title="Deliverables">
              <ul className="space-y-2">
                <Bullet>Agentic assistants for triage and actions.</Bullet>
                <Bullet>Retrieval with guardrails and audits.</Bullet>
                <Bullet>Escalation to human with full context.</Bullet>
              </ul>
            </Section>
            <Section title="Timeline & KPIs">
              <ul className="space-y-2">
                <Bullet>2–4 weeks pilot.</Bullet>
                <Bullet>Deflect 30–60% of tickets.</Bullet>
                <Bullet>First-response &lt;60s; CSAT +15%.</Bullet>
              </ul>
            </Section>
            <Section title="Stack">
              <ul className="space-y-2">
                <Bullet>Vector search, tools/actions, audit trails.</Bullet>
                <Bullet>Role-based permissions and redaction.</Bullet>
                <Bullet>Observability and feedback loops.</Bullet>
              </ul>
            </Section>
          </TabsContent>

          <TabsContent value="reporting" className="mt-8 grid md:grid-cols-2 gap-6">
            <Section title="Problems">
              <ul className="space-y-2">
                <Bullet>KPIs scattered across dashboards.</Bullet>
                <Bullet>No trusted weekly operating review.</Bullet>
                <Bullet>Hard to attribute impact.</Bullet>
              </ul>
            </Section>
            <Section title="Deliverables">
              <ul className="space-y-2">
                <Bullet>North-star metric trees.</Bullet>
                <Bullet>Auto-updated reports and alerts.</Bullet>
                <Bullet>Decision-ready views per role.</Bullet>
              </ul>
            </Section>
            <Section title="Timeline & KPIs">
              <ul className="space-y-2">
                <Bullet>2–3 weeks setup.</Bullet>
                <Bullet>Weekly exec review in 30 mins.</Bullet>
                <Bullet>Time-to-insight down 50%.</Bullet>
              </ul>
            </Section>
            <Section title="Stack">
              <ul className="space-y-2">
                <Bullet>dbt/SQL models, scheduled jobs, alerts.</Bullet>
                <Bullet>Warehouse + charting with Recharts.</Bullet>
                <Bullet>Exports to Sheets/Slides.</Bullet>
              </ul>
            </Section>
          </TabsContent>
        </Tabs>
        <section className="mt-12 rounded-2xl border border-lime/10 p-8 bg-midnight/40 shadow-card flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-display-3">Ready to map KPIs → solutions?</h2>
            <p className="text-slate">We’ll scope a thin-slice pilot and ship in 2–4 weeks.</p>
          </div>
          <a href={basePath('/contact')}><MagneticButton>{t('cta.book')}</MagneticButton></a>
        </section>
      </main>
    </>
  );
};

export default SolutionsPage;

