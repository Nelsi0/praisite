import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import HreflangLinks from '@/components/seo/HreflangLinks';

const Blog: React.FC = () => {
  const { pathname } = useLocation();
  const canonical = `https://prai.tech${pathname}`;
  return (
    <>
      <Helmet>
        <title>PRAI Tech — Blog</title>
        <meta name="description" content="Insights on AI automations, product building, and growth." />
        <link rel="canonical" href={canonical} />
      </Helmet>
      <HreflangLinks />
      <Navigation />
      <main id="main-content" className="container mx-auto px-6 py-24">
        <h1 className="text-display-1 mb-6">Blog</h1>
        <p className="text-slate max-w-3xl">MDX posts with ToC and sharing coming soon.</p>
      </main>
    </>
  );
};

export default Blog;
