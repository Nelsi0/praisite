import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import HreflangLinks from '@/components/seo/HreflangLinks';

const About: React.FC = () => {
  const { pathname } = useLocation();
  const canonical = `https://prai.tech${pathname}`;
  return (
    <>
      <Helmet>
        <title>PRAI Tech — About</title>
        <meta name="description" content="Mission, values, and principles: simplicity, scalability, speed, measurable ROI." />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content="PRAI Tech — About" />
        <meta property="og:description" content="Mission, values, and principles: simplicity, scalability, speed, measurable ROI." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="PRAI Tech — About" />
        <meta name="twitter:description" content="Mission, values, and principles: simplicity, scalability, speed, measurable ROI." />
      </Helmet>
      <HreflangLinks />
      <Navigation />
      <main id="main-content" className="container mx-auto px-6 py-24">
        <h1 className="text-display-1 mb-6">About PRAI Tech</h1>
        <p className="text-slate max-w-3xl">We build AI automations and SaaS with a focus on outcomes over output. Principles: simplicity, scalability, speed, measurable ROI.</p>
      </main>
    </>
  );
};

export default About;
