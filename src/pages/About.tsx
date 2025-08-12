import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import HreflangLinks from '@/components/seo/HreflangLinks';
import { useI18n } from '@/i18n/i18n';

const About: React.FC = () => {
  const { pathname } = useLocation();
  const canonical = `https://prai.tech${pathname}`;
  const { t } = useI18n();
  return (
    <>
      <Helmet>
        <title>{`PRAI Tech — ${t('nav.about')}`}</title>
        <meta name="description" content="Mission, values, and principles: simplicity, scalability, speed, measurable ROI." />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={`PRAI Tech — ${t('nav.about')}`} />
        <meta property="og:description" content="Mission, values, and principles: simplicity, scalability, speed, measurable ROI." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content="https://prai.tech/placeholder.svg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`PRAI Tech — ${t('nav.about')}`} />
        <meta name="twitter:description" content="Mission, values, and principles: simplicity, scalability, speed, measurable ROI." />
        <meta name="twitter:image" content="https://prai.tech/placeholder.svg" />
      </Helmet>
      <HreflangLinks />
      <Navigation />
      <main id="main-content" className="container mx-auto px-6 py-24">
        <header className="mb-10">
          <h1 className="text-display-1 mb-3">{t('nav.about')}</h1>
          <p className="text-slate max-w-3xl">We build AI automations and SaaS with a focus on outcomes over output. Principles: simplicity, scalability, speed, measurable ROI.</p>
        </header>

        <section aria-labelledby="values" className="mb-16">
          <h2 id="values" className="text-display-3 mb-4">Values</h2>
          <ul className="flex flex-wrap gap-3">
            {['Simplicity','Scalability','Speed','Measurable ROI','Security by default'].map((v) => (
              <li key={v} className="px-4 py-2 rounded-full border border-lime/20 text-slate hover:text-white hover-scale">
                {v}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="team" className="mb-16">
          <h2 id="team" className="text-display-3 mb-4">Team</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'AK', role: 'Product & AI' },
              { name: 'MS', role: 'Automation Engineer' },
              { name: 'IV', role: 'Frontend' },
              { name: 'DT', role: 'Data & Integrations' },
              { name: 'NP', role: 'Design' },
              { name: 'YO', role: 'Ops' },
            ].map((m) => (
              <article key={m.name} className="rounded-2xl border border-lime/10 bg-midnight/40 p-6 shadow-card card-hover">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-royal/20 text-royal font-semibold mb-3">
                  {m.name}
                </div>
                <h3 className="text-white font-semibold">{m.role}</h3>
                <p className="text-slate text-sm">PRAI Tech</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="principles" className="mb-16">
          <h2 id="principles" className="text-display-3 mb-4">Principles</h2>
          <ol className="list-decimal list-inside space-y-2 text-slate max-w-3xl">
            <li>Ship thin slices quickly; measure impact.</li>
            <li>Automate repeatable work; keep humans for judgement.</li>
            <li>Choose boring tech for reliability; add AI where it compounds.</li>
            <li>Make data observable end-to-end.</li>
          </ol>
        </section>
      </main>
    </>
  );
};

export default About;
