import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import HreflangLinks from '@/components/seo/HreflangLinks';
import { useI18n } from '@/i18n/i18n';
import { useSpotlight } from '@/hooks/useSpotlight';
import { Button } from '@/components/ui/button';
import AcademyEnrollDialog from '@/components/academy/AcademyEnrollDialog';

const Academy: React.FC = () => {
  const { pathname } = useLocation();
  const canonical = `https://prai.tech${pathname}`;
  const { t } = useI18n();
  const onMouseMove = useSpotlight();
  const [open, setOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const onEnrollClick = (title: string) => { setSelectedCourse(title); setOpen(true); };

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
      <main id="main-content" className="container mx-auto px-6 py-24 relative" onMouseMove={onMouseMove}>
        <div className="spotlight-overlay" aria-hidden />
        <header className="mb-10">
          <h1 className="text-display-1 mb-3">{t('nav.academy')}</h1>
          <p className="text-slate max-w-3xl">{t('academy.subtitle')}</p>
        </header>
        <section aria-labelledby="courses">
          <h2 id="courses" className="text-display-3 mb-6">{t('academy.coursesTitle')}</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: t('academy.items.0.title'), level: t('academy.items.0.level'), outcome: t('academy.items.0.outcome') },
              { title: t('academy.items.1.title'), level: t('academy.items.1.level'), outcome: t('academy.items.1.outcome') },
              { title: t('academy.items.2.title'), level: t('academy.items.2.level'), outcome: t('academy.items.2.outcome') },
            ].map((c) => (
              <article key={c.title} className="rounded-2xl border border-lime/10 p-6 bg-midnight/40 shadow-card card-hover h-full flex flex-col">
                <h3 className="text-white font-semibold text-lg">{c.title}</h3>
                <p className="text-slate text-sm mt-1">{t('academy.labels.level')}: {c.level}</p>
                <p className="text-slate text-sm mt-2">{t('academy.labels.outcome')}: {c.outcome}</p>
                <Button variant="ghost" className="text-royal story-link text-sm mt-auto inline-block p-0 h-auto" onClick={() => onEnrollClick(c.title)}>
                  {t('academy.cta.enroll')}
                </Button>
              </article>
            ))}
          </div>
        </section>
      </main>
      <AcademyEnrollDialog open={open} onOpenChange={setOpen} course={selectedCourse ?? ''} />
    </>
  );
};

export default Academy;
