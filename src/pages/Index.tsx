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
import CaseStudiesPreview from '@/components/home/CaseStudiesPreview';
import ProductsTeaser from '@/components/home/ProductsTeaser';
import BlogTeaser from '@/components/home/BlogTeaser';
import { useI18n } from '@/i18n/i18n';

const Index = () => {
  useScrollReveal();
  const { pathname } = useLocation();
  const canonical = `https://prai.tech${pathname}`;
  const { t } = useI18n();
  return (
    <div className="bg-midnight min-h-screen">
      <Helmet>
        <title>PRAI Tech — Automate. Scale. Ship faster.</title>
        <meta name="description" content="We build AI automations, launch SaaS, and train your team to move 10× faster." />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="PRAI Tech — Automate. Scale. Ship faster." />
        <meta property="og:description" content="We build AI automations, launch SaaS, and train your team to move 10× faster." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="PRAI Tech — Automate. Scale. Ship faster." />
        <meta name="twitter:description" content="We build AI automations, launch SaaS, and train your team to move 10× faster." />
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
        <CaseStudiesPreview />
        <ProductsTeaser />
        <BlogTeaser />
        <Process />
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
                Building AI automations, SaaS products, and training teams to move 10× faster.
              </p>
              <div className="flex space-x-4" aria-label="Social links">
                <a href="#" className="text-slate hover:text-lime transition-colors" aria-label="LinkedIn (coming soon)">LinkedIn</a>
                <a href="#" className="text-slate hover:text-lime transition-colors" aria-label="Twitter (coming soon)">Twitter</a>
                <a href="#" className="text-slate hover:text-lime transition-colors" aria-label="GitHub (coming soon)">GitHub</a>
              </div>
            </div>
            
            <div>
              <h3 className="text-white font-semibold mb-4">Services</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-slate hover:text-lime transition-colors">AI Automations</a></li>
                <li><a href="#" className="text-slate hover:text-lime transition-colors">SaaS Development</a></li>
                <li><a href="#" className="text-slate hover:text-lime transition-colors">Team Training</a></li>
                <li><a href="#" className="text-slate hover:text-lime transition-colors">Consulting</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-white font-semibold mb-4">Company</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-slate hover:text-lime transition-colors">About</a></li>
                <li><a href="#" className="text-slate hover:text-lime transition-colors">Case Studies</a></li>
                <li><a href="#" className="text-slate hover:text-lime transition-colors">Blog</a></li>
                <li><a href="#" className="text-slate hover:text-lime transition-colors">Contact</a></li>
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
