import React, { useState, useEffect } from 'react';
import { animated, useTransition } from '@react-spring/web';
import { useI18n } from '@/i18n/i18n';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface CaseStudy {
  key: string;
  icon: React.ReactNode;
  gradientFrom: string;
  gradientTo: string;
  iconBg: string;
  description: string;
}

const CaseStudiesCarousel: React.FC = () => {
  const { t } = useI18n();
  const navigate = useNavigate();
  
  const cases: CaseStudy[] = [
    {
      key: 'salesOps',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
      ),
      gradientFrom: 'from-purple-600',
      gradientTo: 'to-blue-600',
      iconBg: 'bg-blue-500/20',
      description: 'Automated lead qualification and demo scheduling pipeline that enriches CRM data and routes qualified prospects to sales teams with real-time notifications.',
    },
    {
      key: 'supportTriage',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          <path d="M8 10h.01"></path>
          <path d="M12 10h.01"></path>
          <path d="M16 10h.01"></path>
        </svg>
      ),
      gradientFrom: 'from-cyan-600',
      gradientTo: 'to-teal-600',
      iconBg: 'bg-cyan-500/20',
      description: 'AI-powered support triage agent that analyzes incoming tickets, categorizes issues, provides instant responses, and escalates complex cases to human agents with full context.',
    },
    {
      key: 'billingRecon',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="1" x2="12" y2="23"></line>
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
        </svg>
      ),
      gradientFrom: 'from-emerald-600',
      gradientTo: 'to-green-600',
      iconBg: 'bg-emerald-500/20',
      description: 'Automated billing reconciliation system that matches transactions across payment processors, detects discrepancies, and generates reconciliation reports with zero manual intervention.',
    },
    {
      key: 'leadEnrichment',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
          <circle cx="12" cy="10" r="3"></circle>
        </svg>
      ),
      gradientFrom: 'from-orange-600',
      gradientTo: 'to-amber-600',
      iconBg: 'bg-orange-500/20',
      description: 'Intelligent lead enrichment pipeline that automatically gathers company data, technographics, and intent signals from multiple sources to create comprehensive lead profiles.',
    },
    {
      key: 'revOps',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
        </svg>
      ),
      gradientFrom: 'from-pink-600',
      gradientTo: 'to-rose-600',
      iconBg: 'bg-pink-500/20',
      description: 'Revenue operations dashboards that aggregate data from CRM, billing, and marketing tools to provide real-time insights into customer lifetime value and revenue metrics.',
    },
    {
      key: 'npsInsights',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
          <polyline points="22 4 12 14.01 9 11.01"></polyline>
        </svg>
      ),
      gradientFrom: 'from-indigo-600',
      gradientTo: 'to-purple-600',
      iconBg: 'bg-indigo-500/20',
      description: 'NPS analysis automation that processes survey responses, identifies churn risk factors, and triggers retention workflows for at-risk customers with personalized outreach.',
    },
    {
      key: 'finance',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
        </svg>
      ),
      gradientFrom: 'from-violet-600',
      gradientTo: 'to-purple-600',
      iconBg: 'bg-violet-500/20',
      description: 'Financial automation system that processes transactions, reconciles accounts, and generates accurate financial reports with automated error detection and compliance checks.',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const currentCase = cases[currentIndex];

  const transitions = useTransition(currentCase, {
    keys: (item) => item.key,
    from: { opacity: 0, transform: 'translateX(30px) scale(0.98)' },
    enter: { opacity: 1, transform: 'translateX(0px) scale(1)' },
    leave: { opacity: 0, transform: 'translateX(-30px) scale(0.98)' },
    config: { tension: 280, friction: 60 },
    exitBeforeEnter: true,
  });

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % cases.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + cases.length) % cases.length);
  };

  const handleCardClick = () => {
    if (currentCase.key === 'finance') {
      navigate('/en/case-studies/finance');
    }
  };

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentIndex((prev) => (prev - 1 + cases.length) % cases.length);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setCurrentIndex((prev) => (prev + 1) % cases.length);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-950/20 via-blue-950/20 to-magenta-950/20 rounded-3xl blur-3xl -z-10"></div>
      
      {/* Main card */}
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-slate-950/95 via-slate-900/95 to-slate-950/95 backdrop-blur-sm shadow-2xl min-h-[500px] md:min-h-[600px] w-full">
        {transitions((style, caseData) => {
          if (!caseData) return null;
          
          return (
            <animated.div
              style={style}
              className="absolute inset-0 p-8 md:p-12 z-0"
            >
              <div className="h-full flex flex-col justify-between relative z-10">
                {/* Icon and Title */}
                <div className="flex-1">
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl ${caseData.iconBg} mb-6`}>
                    <div className="text-white">
                      {caseData.icon}
                    </div>
                  </div>
                  
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
                    {t(`cases.${caseData.key}.title`)}
                  </h2>
                  
                  <p className="text-base md:text-lg text-white/80 mb-4 max-w-2xl leading-relaxed">
                    {caseData.description}
                  </p>
                  
                  {t(`cases.${caseData.key}.kpi`) && (
                    <div className="mt-4">
                      <span className="text-sm text-white/60 uppercase tracking-wider">{t('cases.outcome')}</span>
                      <p className="text-lg md:text-xl text-white/95 font-semibold mt-1">
                        {t(`cases.${caseData.key}.kpi`)}
                      </p>
                    </div>
                  )}
                </div>

                {/* Gradient overlay at bottom */}
                <div className={`absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t ${caseData.gradientFrom} ${caseData.gradientTo} opacity-30 pointer-events-none z-0`}></div>
              </div>
            </animated.div>
          );
        })}

        {/* Navigation arrows */}
        <div className="absolute bottom-6 right-6 flex gap-2 z-10">
          <button
            onClick={handlePrev}
            className="w-10 h-10 rounded-lg bg-black/40 hover:bg-black/60 border border-white/10 flex items-center justify-center text-white transition-all duration-200 hover:scale-110"
            aria-label="Previous case"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            className="w-10 h-10 rounded-lg bg-black/40 hover:bg-black/60 border border-white/10 flex items-center justify-center text-white transition-all duration-200 hover:scale-110"
            aria-label="Next case"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Dots indicator */}
        <div className="absolute bottom-6 left-6 flex gap-2 z-10">
          {cases.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-200 ${
                index === currentIndex
                  ? 'bg-white w-8'
                  : 'bg-white/30 hover:bg-white/50'
              }`}
              aria-label={`Go to case ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Read case button - показываем только для finance, так как другие кейсы ещё не реализованы */}
      {currentCase.key === 'finance' && (
        <div className="mt-6 flex justify-center">
          <button
            onClick={handleCardClick}
            className="px-6 py-3 bg-white text-black rounded-lg font-medium hover:bg-white/90 transition-colors duration-200"
          >
            {t('cases.read')}
          </button>
        </div>
      )}
    </div>
  );
};

export default CaseStudiesCarousel;
