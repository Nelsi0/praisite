import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import CaseStudyCard from '@/components/CaseStudyCard';
import HreflangLinks from '@/components/seo/HreflangLinks';

const CaseStudies: React.FC = () => {
  const { pathname } = useLocation();
  const canonical = `https://prai.tech${pathname}`;
  const cases = [
    { title: 'Sales Ops Automation', subtitle: 'B2B SaaS', kpi: '↑ +37% qualified demos' },
    { title: 'Support Triage Agent', subtitle: 'Fintech', kpi: '↓ -83% first response time' },
    { title: 'Billing Reconciliation', subtitle: 'Marketplace', kpi: '↓ -90% manual hours' },
    { title: 'Lead Enrichment', subtitle: 'Developer Tools', kpi: '↑ +24% SQLs' },
    { title: 'RevOps Dashboards', subtitle: 'E-commerce', kpi: '↑ +18% LTV' },
    { title: 'NPS Insights', subtitle: 'EdTech', kpi: '↓ -60% churn risk' },
  ];
  return (
    <>
      <Helmet>
        <title>PRAI Tech — Case Studies</title>
        <meta name="description" content="Real outcomes: before/after KPIs, constraints, stacks, and solutions." />
        <link rel="canonical" href={canonical} />
      </Helmet>
      <HreflangLinks />
      <Navigation />
      <main id="main-content" className="container mx-auto px-6 py-24">
        <h1 className="text-display-1 mb-6">Case Studies</h1>
        <p className="text-slate max-w-3xl">Before/after KPIs, constraints, stacks, and solutions.</p>
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {cases.map((c, i) => (
            <CaseStudyCard key={i} title={c.title} subtitle={c.subtitle} kpi={c.kpi} />
          ))}
        </div>
      </main>
    </>
  );
};

export default CaseStudies;
