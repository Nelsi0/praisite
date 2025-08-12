import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import Navigation from '@/components/Navigation';

const Academy: React.FC = () => {
  const { pathname } = useLocation();
  const canonical = `https://prai.tech${pathname}`;
  return (
    <>
      <Helmet>
        <title>PRAI Tech — Academy</title>
        <meta name="description" content="Courses and workshops: syllabus, levels, outcomes, enroll CTA." />
        <link rel="canonical" href={canonical} />
      </Helmet>
      <Navigation />
      <main className="container mx-auto px-6 py-24">
        <h1 className="text-display-1 mb-6">Academy</h1>
        <p className="text-slate max-w-3xl">Course grid and details coming soon.</p>
      </main>
    </>
  );
};

export default Academy;
