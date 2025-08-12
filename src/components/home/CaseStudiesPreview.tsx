import React from 'react';
import { ArrowRight } from 'lucide-react';
import CaseStudyCard from '@/components/CaseStudyCard';
import { Link } from 'react-router-dom';
import { useI18n } from '@/i18n/i18n';

const CaseStudiesPreview: React.FC = () => {
  const { basePath, t } = useI18n();
  const cases = [
    { title: t('cases.salesOps.title'), subtitle: t('cases.salesOps.subtitle'), kpi: t('cases.salesOps.kpi'), slug: 'sales-ops' },
    { title: t('cases.supportTriage.title'), subtitle: t('cases.supportTriage.subtitle'), kpi: t('cases.supportTriage.kpi'), slug: 'support-triage' },
    { title: t('cases.billingRecon.title'), subtitle: t('cases.billingRecon.subtitle'), kpi: t('cases.billingRecon.kpi'), slug: 'billing-recon' },
  ];
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-display-2 text-white">{t('home.casePreview.title')}</h2>
            <p className="text-slate">{t('home.casePreview.subtitle')}</p>
          </div>
          <Link to={basePath('/case-studies')} className="story-link text-royal">{t('cta.seeCases')}</Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {cases.map((c, i) => (
            <CaseStudyCard key={i} title={c.title} subtitle={c.subtitle} kpi={c.kpi} slug={c.slug} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesPreview;
