import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import HreflangLinks from '@/components/seo/HreflangLinks';

const Products: React.FC = () => {
  const { pathname } = useLocation();
  const canonical = `https://prai.tech${pathname}`;
  return (
    <>
      <Helmet>
        <title>PRAI Tech — Products</title>
        <meta name="description" content="SaaS products: Live, Beta, In‑dev — join waitlists and get early access." />
        <link rel="canonical" href={canonical} />
      </Helmet>
      <HreflangLinks />
      <Navigation />
      <main id="main-content" className="container mx-auto px-6 py-24">
        <h1 className="text-display-1 mb-6">Products</h1>
        <div className="grid md:grid-cols-3 gap-6">
          {/* Live */}
          <article className="rounded-2xl border border-lime/10 p-6 bg-midnight/40 shadow-card card-hover">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-display-3">Ops Copilot</h3>
              <span className="px-2 py-1 rounded-full bg-primary text-primary-foreground text-xs">Live</span>
            </div>
            <ul className="text-slate space-y-2 mb-4 list-disc list-inside">
              <li>Agentic triage for tickets and requests</li>
              <li>Human-in-the-loop approvals</li>
              <li>Audit trail and analytics</li>
            </ul>
            <a href="#" className="text-royal hover:underline" aria-label="Open Ops Copilot">Open</a>
          </article>

          {/* Beta */}
          <article className="rounded-2xl border border-lime/10 p-6 bg-midnight/40 shadow-card card-hover">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-display-3">Data Mesh Sync</h3>
              <span className="px-2 py-1 rounded-full bg-royal text-white text-xs">Beta</span>
            </div>
            <ul className="text-slate space-y-2 mb-4 list-disc list-inside">
              <li>Unified data model across tools</li>
              <li>Idempotent sync jobs</li>
              <li>Schema versioning</li>
            </ul>
            <a href="#" className="text-royal hover:underline" aria-label="Join Data Mesh Sync beta">Join beta</a>
          </article>

          {/* In-dev */}
          <article className="rounded-2xl border border-lime/10 p-6 bg-midnight/40 shadow-card card-hover">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-display-3">Runbooks AI</h3>
              <span className="px-2 py-1 rounded-full bg-muted text-foreground/80 text-xs">In‑dev</span>
            </div>
            <ul className="text-slate space-y-2 mb-4 list-disc list-inside">
              <li>Generate SOPs from actions</li>
              <li>Contextual step guidance</li>
              <li>Versioned approvals</li>
            </ul>
            <a href="#" className="text-royal hover:underline" aria-label="Join Runbooks AI waitlist">Join waitlist</a>
          </article>
        </div>
      </main>
    </>
  );
};

export default Products;
