import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import Navigation from '@/components/Navigation';

const CaseStudies: React.FC = () => {
  const { pathname } = useLocation();
  const canonical = `https://prai.tech${pathname}`;
  return (
    <>
      <Helmet>
        <title>PRAI Tech — Case Studies</title>
        <meta name="description" content="Real outcomes: before/after KPIs, constraints, stacks, and solutions." />
        <link rel="canonical" href={canonical} />
      </Helmet>
      <Navigation />
      <main className="container mx-auto px-6 py-24">
        <h1 className="text-display-1 mb-6">Case Studies</h1>
        <p className="text-slate max-w-3xl">Filterable grid and detailed templates coming soon.</p>
      </main>
    </>
  );
};

export default CaseStudies;
