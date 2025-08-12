import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import HreflangLinks from '@/components/seo/HreflangLinks';
import WaitlistDialog from '@/components/WaitlistDialog';
import { useI18n } from '@/i18n/i18n';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useSpotlight } from '@/hooks/useSpotlight';

const Products: React.FC = () => {
  const { pathname } = useLocation();
  const canonical = `https://prai.tech${pathname}`;
  const { t } = useI18n();
  const onMouseMove = useSpotlight();
  return (
    <>
      <Helmet>
        <title>{`PRAI Tech — ${t('nav.products')}`}</title>
        <meta name="description" content={t('products.meta.description')} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={`PRAI Tech — ${t('nav.products')}`} />
        <meta property="og:description" content={t('products.meta.description')} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content="https://prai.tech/placeholder.svg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`PRAI Tech — ${t('nav.products')}`} />
        <meta name="twitter:description" content={t('products.meta.description')} />
        <meta name="twitter:image" content="https://prai.tech/placeholder.svg" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: [
              { "@type": "ListItem", position: 1, item: { "@type": "SoftwareApplication", name: "Ops Copilot", applicationCategory: "BusinessApplication", operatingSystem: "Web", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } } },
              { "@type": "ListItem", position: 2, item: { "@type": "SoftwareApplication", name: "Data Mesh Sync", applicationCategory: "BusinessApplication", operatingSystem: "Web" } },
              { "@type": "ListItem", position: 3, item: { "@type": "SoftwareApplication", name: "Runbooks AI", applicationCategory: "BusinessApplication", operatingSystem: "Web" } }
            ]
          })}
        </script>
      </Helmet>
      <HreflangLinks />
      <Navigation />
      <main id="main-content" className="container mx-auto px-6 py-24 relative" onMouseMove={onMouseMove}>
        <div className="spotlight-overlay" aria-hidden />
        <h1 className="text-display-1 mb-6">{t('nav.products')}</h1>
        <div className="grid md:grid-cols-3 gap-6 auto-rows-fr items-stretch">
          <article className="rounded-2xl border border-lime/10 p-6 bg-midnight/40 shadow-card card-hover flex flex-col h-full">
            <div className="flex flex-col items-center text-center mb-4 gap-2">
              <Badge className="border-transparent bg-primary text-primary-foreground whitespace-nowrap max-w-full truncate leading-none">
                {t('status.live')}
              </Badge>
              <h3 className="text-display-3 break-words hyphens-auto">{t('products.opsCopilot.name')}</h3>
            </div>
            <ul className="text-slate text-sm space-y-2 mb-6 list-disc list-inside">
              <li>{t('products.opsCopilot.features.0')}</li>
              <li>{t('products.opsCopilot.features.1')}</li>
              <li>{t('products.opsCopilot.features.2')}</li>
            </ul>
            <Button asChild variant="royal" size="sm" className="mt-auto w-full sm:w-auto shrink-0">
              <a href="#" aria-label={`${t('cta.open')} ${t('products.opsCopilot.name')}`}>{t('cta.open')}</a>
            </Button>
          </article>

          <article className="rounded-2xl border border-lime/10 p-6 bg-midnight/40 shadow-card card-hover flex flex-col h-full">
            <div className="flex flex-col items-center text-center mb-4 gap-2">
              <Badge className="border-transparent bg-royal text-white whitespace-nowrap max-w-full truncate leading-none">
                {t('status.beta')}
              </Badge>
              <h3 className="text-display-3 break-words hyphens-auto">{t('products.dataMeshSync.name')}</h3>
            </div>
            <ul className="text-slate text-sm space-y-2 mb-6 list-disc list-inside">
              <li>{t('products.dataMeshSync.features.0')}</li>
              <li>{t('products.dataMeshSync.features.1')}</li>
              <li>{t('products.dataMeshSync.features.2')}</li>
            </ul>
            <WaitlistDialog product={t('products.dataMeshSync.name')} size="sm" className="mt-auto w-full sm:w-auto shrink-0" />
          </article>

          <article className="rounded-2xl border border-lime/10 p-6 bg-midnight/40 shadow-card card-hover flex flex-col h-full">
            <div className="flex flex-col items-center text-center mb-4 gap-2">
              <Badge className="border-transparent bg-muted text-foreground/80 whitespace-nowrap max-w-full truncate leading-none">
                {t('status.indev')}
              </Badge>
              <h3 className="text-display-3 break-words hyphens-auto">{t('products.runbooksAi.name')}</h3>
            </div>
            <ul className="text-slate text-sm space-y-2 mb-6 list-disc list-inside">
              <li>{t('products.runbooksAi.features.0')}</li>
              <li>{t('products.runbooksAi.features.1')}</li>
              <li>{t('products.runbooksAi.features.2')}</li>
            </ul>
            <WaitlistDialog product={t('products.runbooksAi.name')} size="sm" className="mt-auto w-full sm:w-auto shrink-0" />
          </article>
        </div>
      </main>
    </>
  );
};

export default Products;
