import React, { useState, useEffect } from 'react';
import { useI18n } from '@/i18n/i18n';
import { useNavigate } from 'react-router-dom';
import AuroraCard from '@/components/ui/AuroraCard';

interface CaseStudy {
  key: string;
  icon: React.ReactNode;
  gradientFrom: string;
  gradientTo: string;
  iconBgColor: string;
  description: string;
}

// Mapping case keys to English uppercase titles
const getCaseTitle = (key: string): string => {
  const titles: Record<string, string> = {
    finance: 'FINANCE',
    reportPanel: 'REPORT PANEL',
    tryOn: 'TRY ON',
    notaryAutomation: 'NOTARY AUTOMATION',
    bannerGenerator: 'BANNER GENERATOR',
    automatisationN: 'NOTARY AUTOMATION 2',
    telegramAssistant: 'TELEGRAM ASSISTANT',
    adsCreator: 'ADS CREATOR',
    informationCollector: 'INFORMATION COLLECTOR',
  };
  return titles[key] || key.toUpperCase();
};

const CaseStudiesGrid: React.FC = () => {
  const { t, basePath } = useI18n();
  const navigate = useNavigate();
  
  const cases: CaseStudy[] = [
    {
      key: 'finance',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
        </svg>
      ),
      gradientFrom: 'hsl(235 100% 20%)',
      gradientTo: 'hsl(84.2 97.84% 22%)',
      iconBgColor: 'hsl(84.2 97.84% 63.73% / 0.15)',
      description: 'AI-powered assistant-accountant that automates bookkeeping, tracks income and expenses, and categorizes finances across text, voice, and photo inputs to save time and reduce errors.',
    },
    {
      key: 'reportPanel',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
          <polyline points="14 2 14 8 20 8"></polyline>
          <line x1="16" y1="13" x2="8" y2="13"></line>
          <line x1="16" y1="17" x2="8" y2="17"></line>
          <polyline points="10 9 9 9 8 9"></polyline>
        </svg>
      ),
      gradientFrom: 'hsl(210 40% 10%)',
      gradientTo: 'hsl(235 100% 20%)',
      iconBgColor: 'hsl(235 100% 57% / 0.15)',
      description: 'Automated reporting panel that collects data through forms, generates personalized PDFs, and sends smart notifications to eliminate manual work and keep reporting on track.',
    },
    {
      key: 'tryOn',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 7h-9"></path>
          <path d="M14 17H5"></path>
          <circle cx="17" cy="17" r="3"></circle>
          <circle cx="7" cy="7" r="3"></circle>
        </svg>
      ),
      gradientFrom: 'hsl(210 40% 10%)',
      gradientTo: 'hsl(280 100% 25%)',
      iconBgColor: 'hsl(280 100% 60% / 0.15)',
      description: 'Web-based platform that automatically fits clothing items onto AI-generated models, generates multiple natural poses, and offers customizable backgrounds to accelerate catalog production and ad campaign launches without expensive photo shoots.',
    },
    {
      key: 'notaryAutomation',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
          <polyline points="14 2 14 8 20 8"></polyline>
          <line x1="16" y1="13" x2="8" y2="13"></line>
          <line x1="16" y1="17" x2="8" y2="17"></line>
          <polyline points="10 9 9 9 8 9"></polyline>
        </svg>
      ),
      gradientFrom: 'hsl(210 40% 10%)',
      gradientTo: 'hsl(45 100% 25%)',
      iconBgColor: 'hsl(45 100% 60% / 0.15)',
      description: 'Automated notary system that streamlines document processing, verification, and certification workflows.',
    },
    {
      key: 'bannerGenerator',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <circle cx="8.5" cy="8.5" r="1.5"></circle>
          <polyline points="21 15 16 10 5 21"></polyline>
        </svg>
      ),
      gradientFrom: 'hsl(280 100% 25%)',
      gradientTo: 'hsl(340 100% 30%)',
      iconBgColor: 'hsl(340 100% 60% / 0.15)',
      description: 'AI-powered tool that generates social media banners automatically based on brand guidelines and content requirements.',
    },
    {
      key: 'automatisationN',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <path d="M7 9h10M7 12h7M7 15h4"></path>
        </svg>
      ),
      gradientFrom: 'hsl(210 40% 10%)',
      gradientTo: 'hsl(200 100% 30%)',
      iconBgColor: 'hsl(200 100% 60% / 0.15)',
      description: 'Notary workflow automation platform: cases, documents, payments, analytics, and communication in one system.',
    },
    {
      key: 'telegramAssistant',
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 7 7v.5z"></path>
          <polyline points="9.5 12 11.5 14 15 10.5"></polyline>
        </svg>
      ),
      gradientFrom: 'hsl(210 40% 10%)',
      gradientTo: 'hsl(200 100% 40%)',
      iconBgColor: 'hsl(200 100% 60% / 0.15)',
      description:
        'Telegram-based AI assistant that automates daily tasks like expense tracking, scheduling, and replies.',
    },
    {
      key: 'adsCreator',
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <path d="M8 16V8"></path>
          <path d="M16 16V8"></path>
          <path d="M8 12h8"></path>
        </svg>
      ),
      gradientFrom: 'hsl(210 40% 10%)',
      gradientTo: 'hsl(235 100% 20%)',
      iconBgColor: 'hsl(235 100% 57% / 0.15)',
      description: '',
    },
    {
      key: 'informationCollector',
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="16" x2="12" y2="12"></line>
          <line x1="12" y1="8" x2="12.01" y2="8"></line>
        </svg>
      ),
      gradientFrom: 'hsl(210 40% 10%)',
      gradientTo: 'hsl(180 100% 25%)',
      iconBgColor: 'hsl(180 100% 60% / 0.15)',
      description: '',
    },
  ];

  const handleCardClick = (caseKey: string) => {
    if (caseKey === 'finance') {
      navigate(basePath('/case-studies/finance'));
    } else if (caseKey === 'reportPanel') {
      navigate(basePath('/case-studies/report-panel'));
    } else if (caseKey === 'tryOn') {
      navigate(basePath('/case-studies/try-on'));
    } else if (caseKey === 'notaryAutomation') {
      navigate(basePath('/case-studies/notary-automation'));
    } else if (caseKey === 'bannerGenerator') {
      navigate(basePath('/case-studies/banner-generator'));
    } else if (caseKey === 'automatisationN') {
      navigate(basePath('/case-studies/automatisation-n'));
    } else if (caseKey === 'telegramAssistant') {
      navigate(basePath('/case-studies/telegram-ai-assistant'));
    } else if (caseKey === 'adsCreator') {
      navigate(basePath('/case-studies/ads-creator'));
    } else if (caseKey === 'informationCollector') {
      navigate(basePath('/case-studies/information-collector'));
    }
  };

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [visibleCards, setVisibleCards] = useState<boolean[]>(new Array(cases.length).fill(false));

  useEffect(() => {
    const timers = cases.map((_, index) => {
      return setTimeout(() => {
        setVisibleCards(prev => {
          const newCards = [...prev];
          newCards[index] = true;
          return newCards;
        });
      }, index * 50);
    });

    return () => {
      timers.forEach(timer => clearTimeout(timer));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {cases.map((caseData, index) => {
        const hasLink =
          caseData.key === 'finance' ||
          caseData.key === 'reportPanel' ||
          caseData.key === 'tryOn' ||
          caseData.key === 'notaryAutomation' ||
          caseData.key === 'bannerGenerator' ||
          caseData.key === 'automatisationN' ||
          caseData.key === 'telegramAssistant' ||
          caseData.key === 'adsCreator' ||
          caseData.key === 'informationCollector';
        const kpi = t(`cases.${caseData.key}.kpi`);
        const badgeText = kpi || '';

        // Add color variation for middle cards to make grid dynamic
        const getColorVariant = (): 'default' | 'purple' | 'cyan' => {
          if (caseData.key === 'reportPanel') return 'purple';
          if (caseData.key === 'bannerGenerator') return 'purple';
          if (caseData.key === 'adsCreator') return 'purple';
          if (index === 1) return 'cyan';
          return 'default';
        };

        return (
          <div
            key={caseData.key}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            onClick={() => hasLink && handleCardClick(caseData.key)}
            className={`transition-all duration-300 ${
              visibleCards[index] ? 'opacity-100' : 'opacity-0'
            } ${
              hoveredIndex === index ? 'transform -translate-y-2 scale-[1.02]' : ''
            } ${
              hasLink ? 'cursor-pointer' : 'cursor-default'
            }`}
          >
            <AuroraCard
              title={getCaseTitle(caseData.key)}
              description={
                caseData.key === 'finance' ||
                caseData.key === 'reportPanel' ||
                caseData.key === 'tryOn' ||
                caseData.key === 'notaryAutomation' ||
                caseData.key === 'bannerGenerator' ||
                caseData.key === 'automatisationN' ||
                caseData.key === 'telegramAssistant' ||
                caseData.key === 'adsCreator' ||
                caseData.key === 'informationCollector'
                ? t(`cases.${caseData.key}.description`) 
                : caseData.description}
              icon={caseData.icon}
              badgeText={badgeText}
              colorVariant={getColorVariant()}
            />
          </div>
        );
      })}
    </div>
  );
};

export default CaseStudiesGrid;
