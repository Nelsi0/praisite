import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Solutions from '@/components/Solutions';
import Process from '@/components/Process';
import PainsSolutionsMapper from '@/components/PainsSolutionsMapper';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import HreflangLinks from '@/components/seo/HreflangLinks';
import TrustStrip from '@/components/TrustStrip';
import FinalCtaBanner from '@/components/FinalCtaBanner';
import Showcase from '@/components/home/Showcase';
import { useI18n } from '@/i18n/i18n';

const Index = () => {
  useScrollReveal();
  const { pathname } = useLocation();
  const canonical = `https://prai.tech${pathname}`;
  const { t } = useI18n();
  return (
    <div className="bg-midnight min-h-screen">
      <Helmet>
        <title>{`PRAI Tech — ${t('home.headline')}`}</title>
        <meta name="description" content={t('home.sub')} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={`PRAI Tech — ${t('home.headline')}`} />
        <meta property="og:description" content={t('home.sub')} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content="https://prai.tech/placeholder.svg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`PRAI Tech — ${t('home.headline')}`} />
        <meta name="twitter:description" content={t('home.sub')} />
        <meta name="twitter:image" content="https://prai.tech/placeholder.svg" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "PRAI Tech",
            url: "https://prai.tech",
            logo: "https://prai.tech/favicon.ico",
            sameAs: [
              "https://twitter.com/",
              "https://www.linkedin.com/",
              "https://github.com/"
            ]
          })}
        </script>
      </Helmet>
      <HreflangLinks />
      <Navigation />
      <main id="main-content">
        <Hero />
        <TrustStrip />
        <Solutions />
        <PainsSolutionsMapper />
        <Process />
        <Showcase />
        <FinalCtaBanner />
      </main>
      
      {/* Footer */}
      <footer className="py-16 border-t border-lime/10">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="text-lime text-2xl font-bold">[</div>
                <span className="text-white text-xl font-bold tracking-tight">PRAI</span>
                <span className="text-slate text-xl font-bold tracking-tight">TECH</span>
                <div className="text-lime text-2xl font-bold">]</div>
              </div>
              <p className="text-slate mb-6 max-w-md">
                {t('footer.about')}
              </p>
              <div className="flex space-x-4" aria-label="Social links">
                <a href="https://instagram.com/praitech" className="text-slate hover:text-lime transition-colors" aria-label="Instagram" target="_blank" rel="noopener noreferrer">Instagram</a>
                <a href="https://discord.com/invite/praitech" className="text-slate hover:text-lime transition-colors" aria-label="Discord" target="_blank" rel="noopener noreferrer">Discord</a>
                <a href="https://t.me/praitech" className="text-slate hover:text-lime transition-colors" aria-label="Telegram" target="_blank" rel="noopener noreferrer">Telegram</a>
                <a href="https://www.linkedin.com/company/praitech" className="text-slate hover:text-lime transition-colors" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              </div>
            </div>
            
            <div>
              <h3 className="text-white font-semibold mb-4">{t('footer.services')}</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-slate hover:text-lime transition-colors">{t('footer.services.ai')}</a></li>
                <li><a href="#" className="text-slate hover:text-lime transition-colors">{t('footer.services.saas')}</a></li>
                <li><a href="#" className="text-slate hover:text-lime transition-colors">{t('footer.services.training')}</a></li>
                <li><a href="#" className="text-slate hover:text-lime transition-colors">{t('footer.services.consulting')}</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-white font-semibold mb-4">{t('footer.company')}</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-slate hover:text-lime transition-colors">{t('footer.company.about')}</a></li>
                <li><a href="#" className="text-slate hover:text-lime transition-colors">{t('footer.company.cases')}</a></li>
                <li><a href="#" className="text-slate hover:text-lime transition-colors">{t('footer.company.blog')}</a></li>
                <li><a href="#" className="text-slate hover:text-lime transition-colors">{t('footer.company.contact')}</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-lime/10 mt-12 pt-8 text-center">
            <p className="text-slate text-sm">
              {t('footer.copy')}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
