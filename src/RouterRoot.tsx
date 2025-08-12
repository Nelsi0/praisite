import React from 'react';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { Routes, Route, Navigate, useParams } from 'react-router-dom';
import { I18nProvider } from '@/i18n/i18n';
import SeoBreadcrumbs from '@/components/SeoBreadcrumbs';
import Index from '@/pages/Index';
import About from '@/pages/About';
import SolutionsPage from '@/pages/SolutionsPage';
import Products from '@/pages/Products';
import CaseStudies from '@/pages/CaseStudies';
import Blog from '@/pages/Blog';
import Academy from '@/pages/Academy';
import Contact from '@/pages/Contact';
import NotFound from '@/pages/NotFound';
import QuickButtons from '@/components/QuickButtons';

const LangRoutes: React.FC = () => {
  return (
    <I18nProvider>
      <>
        {/* Global breadcrumbs JSON-LD for current path */}
        <SeoBreadcrumbs />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/products" element={<Products />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/academy" element={<Academy />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <QuickButtons />
      </>
    </I18nProvider>
  );
};

const RouterRoot: React.FC = () => {
  return (
    <HelmetProvider>
      <Routes>
        <Route path="/" element={<Navigate to="/en" replace />} />
        <Route path=":lang/*" element={<LangRoutes />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </HelmetProvider>
  );
};

export default RouterRoot;
