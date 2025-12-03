import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation, Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import HreflangLinks from '@/components/seo/HreflangLinks';
import WaitlistDialog from '@/components/WaitlistDialog';
import BookDialog from '@/components/BookDialog';
import { useI18n } from '@/i18n/i18n';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';


const Products: React.FC = () => {
  const { pathname } = useLocation();
  const canonical = `https://praitech.io${pathname}`;
  const { t, basePath } = useI18n();
  
  const products = [
    { key: 'opsCopilot', status: 'live' as const, hasLink: true, linkPath: '/case-studies/sales-ops', hidden: true },
    { key: 'dataMeshSync', status: 'beta' as const, hasLink: false, hidden: true },
    { key: 'runbooksAi', status: 'indev' as const, hasLink: false, hidden: true },
    { key: 'aiAgents', status: 'live' as const, hasLink: false },
    { key: 'mediaGenerators', status: 'live' as const, hasLink: false },
    { key: 'contentFactories', status: 'live' as const, hasLink: false },
    { key: 'adminPanels', status: 'live' as const, hasLink: false },
    { key: 'marketplaces', status: 'live' as const, hasLink: false },
    { key: 'aiAdminPanels', status: 'live' as const, hasLink: false },
    { key: 'softwareDevelopment', status: 'live' as const, hasLink: false },
    { key: 'automations', status: 'live' as const, hasLink: false },
    { key: 'n8nAutomations', status: 'live' as const, hasLink: false },
    { key: 'softwareAutomations', status: 'live' as const, hasLink: false },
    { key: 'telegramBots', status: 'live' as const, hasLink: false },
    { key: 'saasProducts', status: 'live' as const, hasLink: false },
  ];

  const getBadgeClassName = (status: 'live' | 'beta' | 'indev') => {
    if (status === 'live') {
      return 'border-transparent bg-primary text-primary-foreground';
    }
    if (status === 'beta') {
      return 'border-transparent bg-royal text-white';
    }
    return 'border-transparent bg-muted text-foreground/80';
  };

  const getStatusKey = (status: 'live' | 'beta' | 'indev') => {
    return `status.${status}`;
  };

  const visibleProducts = products.filter(p => !p.hidden);
  const productNames = visibleProducts.map(p => t(`products.${p.key}.name`));
  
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
        <meta property="og:image" content="https://praitech.io/placeholder.svg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`PRAI Tech — ${t('nav.products')}`} />
        <meta name="twitter:description" content={t('products.meta.description')} />
        <meta name="twitter:image" content="https://praitech.io/placeholder.svg" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListElement: productNames.map((name, index) => ({
              "@type": "ListItem",
              position: index + 1,
              item: {
                "@type": "SoftwareApplication",
                name: name,
                applicationCategory: "BusinessApplication",
                operatingSystem: "Web"
              }
            }))
          })}
        </script>
      </Helmet>
      <HreflangLinks />
      <Navigation />
      <main id="main-content" className="container mx-auto px-6 py-24 relative">
        <h1 className="text-display-1 mb-6">{t('nav.products')}</h1>
        <div className="grid md:grid-cols-3 gap-6 auto-rows-fr items-stretch">
          {visibleProducts.map((product) => (
            <article key={product.key} className="rounded-2xl border border-lime/10 p-6 bg-midnight/40 shadow-card card-hover flex flex-col h-full">
              <div className="flex flex-col items-center text-center mb-4 gap-2">
                <Badge className={`${getBadgeClassName(product.status)} whitespace-nowrap max-w-full truncate leading-none`}>
                  {t(getStatusKey(product.status))}
                </Badge>
                <h3 className="text-display-3 break-words hyphens-auto">{t(`products.${product.key}.name`)}</h3>
              </div>
              <ul className="text-slate text-sm space-y-2 mb-6 list-disc list-inside">
                <li>{t(`products.${product.key}.features.0`)}</li>
                <li>{t(`products.${product.key}.features.1`)}</li>
                <li>{t(`products.${product.key}.features.2`)}</li>
              </ul>
              {product.hasLink && product.linkPath ? (
                <Button asChild variant="primary" size="sm" className="mt-auto w-full sm:w-auto shrink-0">
                  <Link to={basePath(product.linkPath)} aria-label={`${t('cta.open')} ${t(`products.${product.key}.name`)}`}>
                    {t('cta.open')}
                  </Link>
                </Button>
              ) : product.status === 'live' ? (
                <BookDialog product={t(`products.${product.key}.name`)} size="sm" className="mt-auto w-full sm:w-auto shrink-0" />
              ) : (
                <WaitlistDialog product={t(`products.${product.key}.name`)} size="sm" className="mt-auto w-full sm:w-auto shrink-0" />
              )}
            </article>
          ))}
        </div>
      </main>
    </>
  );
};

export default Products;
