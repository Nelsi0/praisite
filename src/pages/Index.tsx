import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation, Link } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Solutions from '@/components/Solutions';
import Process from '@/components/Process';
import PainsSolutionsMapper from '@/components/PainsSolutionsMapper';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import HreflangLinks from '@/components/seo/HreflangLinks';
import FinalCtaBanner from '@/components/FinalCtaBanner';
import TrustStrip from '@/components/TrustStrip';
import Showcase from '@/components/home/Showcase';
import About from '@/components/About';
import Newsletter from '@/components/Newsletter';
import { useI18n } from '@/i18n/i18n';
import { useBookingDialog } from '@/components/BookingDialogProvider';

const Index = () => {
  useScrollReveal();
  const { pathname } = useLocation();
  const canonical = `https://praitech.io${pathname}`;
  const { t, basePath } = useI18n();
  const booking = useBookingDialog();
  return (
    <div className="bg-midnight min-h-screen overflow-hidden">
      <Helmet>
        <title>{`PRAI Tech — ${t('home.headline')}`}</title>
        <meta name="description" content={t('home.sub')} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={`PRAI Tech — ${t('home.headline')}`} />
        <meta property="og:description" content={t('home.sub')} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content="https://praitech.io/placeholder.svg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`PRAI Tech — ${t('home.headline')}`} />
        <meta name="twitter:description" content={t('home.sub')} />
        <meta name="twitter:image" content="https://praitech.io/placeholder.svg" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "PRAI Tech",
            url: "https://praitech.io",
            logo: "https://praitech.io/images/logo/logo.png",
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
        <About />
        <FinalCtaBanner />
        <Newsletter />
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
              <div className="flex flex-wrap gap-4" aria-label="Social links">
                <a href="https://www.instagram.com/prai_tech" className="text-slate transition-colors hover:text-lime" aria-label="Instagram" target="_blank" rel="noopener noreferrer">Instagram</a>
                <a href="https://x.com/techprai" className="text-slate transition-colors hover:text-lime" aria-label="X (Twitter)" target="_blank" rel="noopener noreferrer">X</a>
                <a href="https://www.reddit.com/user/PRAITech/" className="text-slate transition-colors hover:text-lime" aria-label="Reddit" target="_blank" rel="noopener noreferrer">Reddit</a>
                <a href="https://t.me/praitech" className="text-slate transition-colors hover:text-lime" aria-label="Telegram" target="_blank" rel="noopener noreferrer">Telegram</a>
                <a href="https://www.linkedin.com/company/prai-tech/" className="text-slate transition-colors hover:text-lime" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a href="https://www.facebook.com/people/PRAI-Tech/61579933713300/" className="text-slate transition-colors hover:text-lime" aria-label="Facebook" target="_blank" rel="noopener noreferrer">Facebook</a>
              </div>
            </div>
            
            <div>
              <h3 className="text-white font-semibold mb-4">{t('footer.services')}</h3>
              <ul className="space-y-2">
                <li><Link to={basePath('/solutions#automations')} className="text-slate transition-colors hover:text-lime">{t('footer.services.ai')}</Link></li>
                <li><Link to={basePath('/solutions')} className="text-slate transition-colors hover:text-lime">{t('footer.services.saas')}</Link></li>
                <li><Link to={basePath('/academy')} className="text-slate transition-colors hover:text-lime">{t('footer.services.training')}</Link></li>
                <li><button onClick={booking.open} className="text-slate transition-colors hover:text-lime text-left">{t('footer.services.consulting')}</button></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-white font-semibold mb-4">{t('footer.company')}</h3>
              <ul className="space-y-2">
                <li><Link to={basePath('/about')} className="text-slate transition-colors hover:text-lime">{t('footer.company.about')}</Link></li>
                <li><Link to={basePath('/case-studies')} className="text-slate transition-colors hover:text-lime">{t('footer.company.cases')}</Link></li>
                <li><Link to={basePath('/blog')} className="text-slate transition-colors hover:text-lime">{t('footer.company.blog')}</Link></li>
                <li><Link to={basePath('/contact')} className="text-slate transition-colors hover:text-lime">{t('footer.company.contact')}</Link></li>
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
