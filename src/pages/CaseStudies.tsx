import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import CaseStudyCard from '@/components/CaseStudyCard';
import HreflangLinks from '@/components/seo/HreflangLinks';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useI18n } from '@/i18n/i18n';
import { useSpotlight } from '@/hooks/useSpotlight';

const CaseStudies: React.FC = () => {
  const { pathname } = useLocation();
  const canonical = `https://prai.tech${pathname}`;
  const { t, lang } = useI18n();
  const cases = [
    { title: t('cases.salesOps.title'), subtitle: t('cases.salesOps.subtitle'), kpi: t('cases.salesOps.kpi'), slug: 'sales-ops' },
    { title: t('cases.supportTriage.title'), subtitle: t('cases.supportTriage.subtitle'), kpi: t('cases.supportTriage.kpi'), slug: 'support-triage' },
    { title: t('cases.billingRecon.title'), subtitle: t('cases.billingRecon.subtitle'), kpi: t('cases.billingRecon.kpi'), slug: 'billing-recon' },
    { title: t('cases.leadEnrichment.title'), subtitle: t('cases.leadEnrichment.subtitle'), kpi: t('cases.leadEnrichment.kpi'), slug: 'lead-enrichment' },
    { title: t('cases.revOps.title'), subtitle: t('cases.revOps.subtitle'), kpi: t('cases.revOps.kpi'), slug: 'rev-ops' },
    { title: t('cases.npsInsights.title'), subtitle: t('cases.npsInsights.subtitle'), kpi: t('cases.npsInsights.kpi'), slug: 'nps-insights' },
  ];
  const categories = [t('filters.all'), ...Array.from(new Set(cases.map(c => c.subtitle)))]
  const [filter, setFilter] = React.useState<string>(t('filters.all'))
  React.useEffect(() => { setFilter(t('filters.all')); }, [lang, t]);
  const visible = filter === t('filters.all') ? cases : cases.filter(c => c.subtitle === filter)
  const onMouseMove = useSpotlight();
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
        <meta property="og:image" content="https://prai.tech/placeholder.svg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`PRAI Tech — ${t('nav.caseStudies')}`} />
        <meta name="twitter:description" content="Real outcomes: before/after KPIs, constraints, stacks, and solutions." />
        <meta name="twitter:image" content="https://prai.tech/placeholder.svg" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: cases.map((c, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: { "@type": "CreativeWork", headline: c.title, about: c.subtitle, description: c.kpi }
            }))
          })}
        </script>
      </Helmet>
      <HreflangLinks />
      <Navigation />
      <main id="main-content" className="container mx-auto px-6 py-24 relative" onMouseMove={onMouseMove}>
        <div className="spotlight-overlay" aria-hidden />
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
            <CaseStudyCard key={i} title={c.title} subtitle={c.subtitle} kpi={c.kpi} slug={c.slug} />
          ))}
        </div>
      </main>
    </>
  );
};

export default CaseStudies;
