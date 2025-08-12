import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import HreflangLinks from '@/components/seo/HreflangLinks';
import { useI18n } from '@/i18n/i18n';

const Blog: React.FC = () => {
  const { pathname } = useLocation();
  const canonical = `https://prai.tech${pathname}`;
  const { t } = useI18n();
  const posts = [
    { title: 'Designing agentic assistants with guardrails', date: '2024-07-12', url: 'https://prai.tech/blog/agents-guardrails' },
    { title: 'SaaS velocity: balancing speed and quality', date: '2024-06-28', url: 'https://prai.tech/blog/saas-velocity' },
    { title: 'From silos to sync: your data mesh starter', date: '2024-06-10', url: 'https://prai.tech/blog/data-mesh-starter' },
  ];
  return (
    <>
      <Helmet>
        <title>{`PRAI Tech — ${t('nav.blog')}`}</title>
        <meta name="description" content="Insights on AI automations, product building, and growth." />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={`PRAI Tech — ${t('nav.blog')}`} />
        <meta property="og:description" content="Insights on AI automations, product building, and growth." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`PRAI Tech — ${t('nav.blog')}`} />
        <meta name="twitter:description" content="Insights on AI automations, product building, and growth." />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: posts.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: { "@type": "BlogPosting", headline: p.title, datePublished: p.date, url: p.url }
            }))
          })}
        </script>
      </Helmet>
      <HreflangLinks />
      <Navigation />
      <main id="main-content" className="container mx-auto px-6 py-24">
        <h1 className="text-display-1 mb-6">{t('nav.blog')}</h1>
        <p className="text-slate max-w-3xl">MDX posts with ToC and sharing coming soon.</p>
      </main>
    </>
  );
};

export default Blog;
