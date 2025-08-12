import React from 'react';
import { useI18n } from '@/i18n/i18n';

export type CaseMeta = {
  title: string;
  date: string;
  description?: string;
  client?: string;
  industry?: string;
  image?: string;
};

const CaseHero: React.FC<{ meta: CaseMeta }> = ({ meta }) => {
  const { t } = useI18n();
  return (
    <header className="relative mb-10 rounded-2xl overflow-hidden bg-gradient-midnight shadow-card">
      {/* Background image (optional) */}
      {meta.image && (
        <img
          src={meta.image}
          alt={`${meta.title} hero background`}
          className="absolute inset-0 w-full h-full object-cover opacity-20"
          loading="eager"
        />
      )}
      <div className="relative z-10 px-6 md:px-10 py-10 md:py-14">
        <div className="inline-flex items-center gap-3 text-xs text-slate mb-4">
          {meta.client && (
            <span className="px-2 py-1 rounded-md bg-secondary/60 border border-border">{t('case.meta.client')}: {meta.client}</span>
          )}
          {meta.industry && (
            <span className="px-2 py-1 rounded-md bg-secondary/60 border border-border">{t('case.meta.industry')}: {meta.industry}</span>
          )}
          {meta.date && (
            <time className="px-2 py-1 rounded-md bg-secondary/60 border border-border" dateTime={meta.date}>
              {t('case.meta.date')}: {meta.date}
            </time>
          )}
        </div>
        {meta.description && (
          <p className="max-w-3xl text-base md:text-lg text-slate">
            {meta.description}
          </p>
        )}
      </div>
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-royal/10 via-transparent to-lime/10" />
    </header>
  );
};

export default CaseHero;
