import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import HreflangLinks from '@/components/seo/HreflangLinks';
import { useI18n } from '@/i18n/i18n';

const About: React.FC = () => {
  const { pathname } = useLocation();
  const canonical = `https://praitech.io${pathname}`;
  const { t } = useI18n();
  return (
    <>
      <Helmet>
        <title>{`PRAI Tech — ${t('nav.about')}`}</title>
        <meta name="description" content={t('about.meta.description')} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={`PRAI Tech — ${t('nav.about')}`} />
        <meta property="og:description" content={t('about.meta.description')} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content="https://praitech.io/placeholder.svg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`PRAI Tech — ${t('nav.about')}`} />
        <meta name="twitter:description" content={t('about.meta.description')} />
        <meta name="twitter:image" content="https://praitech.io/placeholder.svg" />
      </Helmet>
      <HreflangLinks />
      <Navigation />
      <main id="main-content" className="container mx-auto px-6 py-24">
        <header className="mb-10">
          <h1 className="text-display-1 mb-3">{t('nav.about')}</h1>
          <p className="text-slate max-w-3xl">{t('about.page.description')}</p>
        </header>

        <section aria-labelledby="values" className="mb-16">
          <h2 id="values" className="text-display-3 mb-4">{t('about.sections.values.title')}</h2>
          <ul className="flex flex-wrap gap-3">
            {[0, 1, 2, 3, 4].map((i) => (
              <li key={i} className="px-4 py-2 rounded-full border border-lime/20 text-slate hover:text-white hover-scale">
                {t(`about.values.list.${i}`)}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="team" className="mb-16">
          <h2 id="team" className="text-display-3 mb-4">{t('about.sections.team.title')}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'AK', roleKey: 'product' },
              { name: 'MS', roleKey: 'automation' },
              { name: 'IV', roleKey: 'frontend' },
              { name: 'DT', roleKey: 'data' },
              { name: 'NP', roleKey: 'design' },
              { name: 'YO', roleKey: 'ops' },
            ].map((m) => (
              <article key={m.name} className="rounded-2xl border border-lime/10 bg-midnight/40 p-6 shadow-card card-hover">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-royal/20 text-royal font-semibold mb-3">
                  {m.name}
                </div>
                <h3 className="text-white font-semibold">{t(`about.team.roles.${m.roleKey}`)}</h3>
                <p className="text-slate text-sm">PRAI Tech</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="principles" className="mb-16">
          <h2 id="principles" className="text-display-3 mb-4">{t('about.sections.principles.title')}</h2>
          <ol className="list-decimal list-inside space-y-2 text-slate max-w-3xl">
            {[0, 1, 2, 3].map((i) => (
              <li key={i}>{t(`about.principles.${i}`)}</li>
            ))}
          </ol>
        </section>
      </main>
    </>
  );
};

export default About;
