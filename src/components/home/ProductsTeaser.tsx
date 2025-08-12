import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { useI18n } from '@/i18n/i18n';
import WaitlistForm from '@/components/WaitlistForm';

const products = [
  { kind: 'live' as const, name: 'opsCopilot', status: 'status.live', desc: 'products.opsCopilot.desc' },
  { kind: 'beta' as const, name: 'dataMeshSync', status: 'status.beta', desc: 'products.dataMeshSync.desc' },
  { kind: 'indev' as const, name: 'runbooksAi', status: 'status.indev', desc: 'products.runbooksAi.desc' },
];

const ProductsTeaser: React.FC = () => {
  const { basePath, t } = useI18n();
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-display-2 text-white">{t('home.productsTeaser.title')}</h2>
            <p className="text-slate">{t('home.productsTeaser.subtitle')}</p>
          </div>
          <Link to={basePath('/products')} className="story-link text-royal">{t('nav.products')}</Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {products.map((p) => (
            <article key={p.name} className="rounded-2xl border border-lime/10 p-6 bg-midnight/40 shadow-card card-hover">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xl font-semibold text-white">{t(`products.${p.name}.name`)}</h3>
                <Badge variant="secondary">{t(p.status)}</Badge>
              </div>
              <p className="text-slate mb-4">{t(p.desc)}</p>
              {p.kind === 'live' ? (
                <Link to={basePath('/products')} className="story-link text-royal">{t('cta.open')}</Link>
              ) : (
                <WaitlistForm product={t(`products.${p.name}.name`)} compact />
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsTeaser;
