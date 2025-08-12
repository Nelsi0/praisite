import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import Navigation from '@/components/Navigation';

const Products: React.FC = () => {
  const { pathname } = useLocation();
  const canonical = `https://prai.tech${pathname}`;
  return (
    <>
      <Helmet>
        <title>PRAI Tech — Products</title>
        <meta name="description" content="SaaS products: Live, Beta, In‑dev — join waitlists and get early access." />
        <link rel="canonical" href={canonical} />
      </Helmet>
      <Navigation />
      <main className="container mx-auto px-6 py-24">
        <h1 className="text-display-1 mb-6">Products</h1>
        <p className="text-slate max-w-3xl">Cards with status badges and feature checklists coming soon.</p>
      </main>
    </>
  );
};

export default Products;
