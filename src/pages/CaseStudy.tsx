import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation, useParams } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import { useI18n } from '@/i18n/i18n';
import FinanceCase from '@/components/case/FinanceCase';
import ReportPanelCase from '@/components/case/ReportPanelCase';
import TryOnCase from '@/components/case/TryOnCase';
import NotaryAutomationCase from '@/components/case/NotaryAutomationCase';
import BannerGeneratorCase from '@/components/case/BannerGeneratorCase';
import AutomatisationNCase from '@/components/case/AutomatisationNCase';
import TelegramAssistantCase from '@/components/case/TelegramAssistantCase';
import AdsCreatorCase from '@/components/case/AdsCreatorCase';
import InformationCollectorCase from '@/components/case/InformationCollectorCase';

const CaseStudy: React.FC = () => {
  const { slug } = useParams();
  const { pathname } = useLocation();
  const canonical = `https://praitech.io${pathname}`;
  const { t } = useI18n();

  // Определяем, какой компонент кейса показывать
  const renderCaseContent = () => {
    if (slug === 'finance') {
      return <FinanceCase />;
    }
    
    if (slug === 'report-panel') {
      return <ReportPanelCase />;
    }
    
    if (slug === 'try-on') {
      return <TryOnCase />;
    }
    
    if (slug === 'notary-automation') {
      return <NotaryAutomationCase />;
    }

    if (slug === 'banner-generator') {
      return <BannerGeneratorCase />;
    }

    if (slug === 'automatisation-n') {
      return <AutomatisationNCase />;
    }

    if (slug === 'telegram-ai-assistant') {
      return <TelegramAssistantCase />;
    }

    if (slug === 'ads-creator') {
      return <AdsCreatorCase />;
    }

    if (slug === 'information-collector') {
      return <InformationCollectorCase />;
    }
    
    // Пустой контейнер по умолчанию — контент кейса будет добавлен позже
    return <main id="main-content" className="container mx-auto px-6 py-24" />;
  };

  return (
    <>
      <Helmet>
        <title>{`PRAI Tech — ${t('cases.title')}`}</title>
        <meta name="description" content={t('cases.subtitle')} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={`PRAI Tech — ${t('cases.title')}`} />
        <meta property="og:description" content={t('cases.subtitle')} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content="https://praitech.io/placeholder.svg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`PRAI Tech — ${t('cases.title')}`} />
        <meta name="twitter:description" content={t('cases.subtitle')} />
        <meta name="twitter:image" content="https://praitech.io/placeholder.svg" />
      </Helmet>
      <Navigation />
      {renderCaseContent()}
    </>
  );
};

export default CaseStudy;
