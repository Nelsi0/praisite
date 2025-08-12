import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import HreflangLinks from '@/components/seo/HreflangLinks';
import { useI18n } from '@/i18n/i18n';

const Academy: React.FC = () => {
  const { pathname } = useLocation();
  const canonical = `https://prai.tech${pathname}`;
  const { t } = useI18n();
  return (
    <>
      <Helmet>
        <title>{`PRAI Tech — ${t('nav.academy')}`}</title>
        <meta name="description" content="Courses and workshops: syllabus, levels, outcomes, enroll CTA." />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={`PRAI Tech — ${t('nav.academy')}`} />
        <meta property="og:description" content="Courses and workshops: syllabus, levels, outcomes, enroll CTA." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content="https://prai.tech/placeholder.svg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`PRAI Tech — ${t('nav.academy')}`} />
        <meta name="twitter:description" content="Courses and workshops: syllabus, levels, outcomes, enroll CTA." />
        <meta name="twitter:image" content="https://prai.tech/placeholder.svg" />
      </Helmet>
      <HreflangLinks />
      <Navigation />
      <main id="main-content" className="container mx-auto px-6 py-24">
        <header className="mb-10">
          <h1 className="text-display-1 mb-3">{t('nav.academy')}</h1>
          <p className="text-slate max-w-3xl">Courses and workshops focused on building with AI, automation, and product velocity.</p>
        </header>
        <section aria-labelledby="courses">
          <h2 id="courses" className="text-display-3 mb-6">Courses</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'Automation Sprint', level: 'Intermediate', outcome: 'Ship an internal AI automation in 1 week' },
              { title: 'Agentic Assistants 101', level: 'Beginner', outcome: 'Design safe assistants with guardrails' },
              { title: 'Data Mesh Basics', level: 'Intermediate', outcome: 'Set up a unified data layer + sync jobs' },
            ].map((c) => (
              <article key={c.title} className="rounded-2xl border border-lime/10 p-6 bg-midnight/40 shadow-card card-hover">
                <h3 className="text-white font-semibold text-lg">{c.title}</h3>
                <p className="text-slate text-sm mt-1">Level: {c.level}</p>
                <p className="text-slate text-sm mt-2">Outcome: {c.outcome}</p>
                <a href="#" className="text-royal story-link text-sm mt-3 inline-block">Enroll</a>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
};

export default Academy;
