import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import Navigation from '@/components/Navigation';

const SolutionsPage: React.FC = () => {
  const { pathname } = useLocation();
  const canonical = `https://prai.tech${pathname}`;
  return (
    <>
      <Helmet>
        <title>PRAI Tech — Solutions</title>
        <meta name="description" content="AI Automations, Integrations, Agentic Assistants, Reporting — tailored to your KPIs." />
        <link rel="canonical" href={canonical} />
      </Helmet>
      <Navigation />
      <main className="container mx-auto px-6 py-24">
        <h1 className="text-display-1 mb-6">Solutions</h1>
        <p className="text-slate max-w-3xl">Tabs coming soon: Automations / Integrations / Agents / Reporting.</p>
      </main>
    </>
  );
};

export default SolutionsPage;
