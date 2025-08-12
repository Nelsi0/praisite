import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import CaseStudyCard from '@/components/CaseStudyCard';
import HreflangLinks from '@/components/seo/HreflangLinks';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useI18n } from '@/i18n/i18n';

const CaseStudies: React.FC = () => {
  const { pathname } = useLocation();
  const canonical = `https://prai.tech${pathname}`;
  const { t } = useI18n();
  const cases = [
    { title: 'Sales Ops Automation', subtitle: 'B2B SaaS', kpi: '↑ +37% qualified demos' },
    { title: 'Support Triage Agent', subtitle: 'Fintech', kpi: '↓ -83% first response time' },
    { title: 'Billing Reconciliation', subtitle: 'Marketplace', kpi: '↓ -90% manual hours' },
    { title: 'Lead Enrichment', subtitle: 'Developer Tools', kpi: '↑ +24% SQLs' },
    { title: 'RevOps Dashboards', subtitle: 'E-commerce', kpi: '↑ +18% LTV' },
    { title: 'NPS Insights', subtitle: 'EdTech', kpi: '↓ -60% churn risk' },
  ];
  const categories = ['All', ...Array.from(new Set(cases.map(c => c.subtitle)))];
  const [filter, setFilter] = React.useState<string>('All');
  const visible = filter === 'All' ? cases : cases.filter(c => c.subtitle === filter);
  return (
    <>
      <Helmet>
        <title>{`PRAI Tech — ${t('nav.caseStudies')}`}</title>
        <meta name="description" content="Real outcomes: before/after KPIs, constraints, stacks, and solutions." />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={`PRAI Tech — ${t('nav.caseStudies')}`} />
        <meta property="og:description" content="Real outcomes: before/after KPIs, constraints, stacks, and solutions." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`PRAI Tech — ${t('nav.caseStudies')}`} />
        <meta name="twitter:description" content="Real outcomes: before/after KPIs, constraints, stacks, and solutions." />
      </Helmet>
      <HreflangLinks />
      <Navigation />
      <main id="main-content" className="container mx-auto px-6 py-24">
        <h1 className="text-display-1 mb-6">{t('nav.caseStudies')}</h1>
        <p className="text-slate max-w-3xl">{t('home.casePreview.subtitle')}</p>
        <div className="mt-6">
          <Tabs value={filter} onValueChange={setFilter}>
            <TabsList className="bg-midnight/60 border border-lime/10 rounded-2xl p-1 flex flex-wrap gap-2">
              {categories.map((cat) => (
                <TabsTrigger key={cat} value={cat} className="rounded-xl data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-sm">
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {visible.map((c, i) => (
            <CaseStudyCard key={i} title={c.title} subtitle={c.subtitle} kpi={c.kpi} />
          ))}
        </div>
      </main>
    </>
  );
};

export default CaseStudies;
