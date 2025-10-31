import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import HreflangLinks from '@/components/seo/HreflangLinks';
import { useI18n } from '@/i18n/i18n';
import { Mail, Phone, MapPin } from 'lucide-react';
import MagneticButton from '@/components/MagneticButton';
import { useBookingDialog } from '@/components/BookingDialogProvider';

const Contact: React.FC = () => {
  const { pathname } = useLocation();
  const canonical = `https://prai.tech${pathname}`;
  const { t } = useI18n();
  const booking = useBookingDialog();

  return (
    <>
      <Helmet>
        <title>{`PRAI Tech — ${t('contact.title')}`}</title>
        <meta name="description" content={t('contact.meta.description')} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={`PRAI Tech — ${t('contact.title')}`} />
        <meta property="og:description" content={t('contact.meta.description')} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content="https://prai.tech/placeholder.svg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`PRAI Tech — ${t('contact.title')}`} />
        <meta name="twitter:description" content={t('contact.meta.description')} />
        <meta name="twitter:image" content="https://prai.tech/placeholder.svg" />
      </Helmet>
      <HreflangLinks />
      <Navigation />
      <main id="main-content" className="container mx-auto px-6 py-24">
        <header className="mb-12 text-center">
          <h1 className="text-display-1 mb-4">{t('contact.title')}</h1>
          <p className="text-slate text-lg max-w-2xl mx-auto">{t('contact.subtitle')}</p>
        </header>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
          {/* Email */}
          <a 
            href="mailto:contact@praitech.io"
            className="rounded-2xl border border-lime/10 p-8 bg-midnight/40 shadow-card card-hover flex flex-col items-center text-center group"
          >
            <div className="w-16 h-16 rounded-xl bg-royal/20 flex items-center justify-center mb-4 group-hover:bg-royal/30 transition-colors">
              <Mail className="w-8 h-8 text-royal" />
            </div>
            <h3 className="text-white font-semibold text-lg mb-2">{t('contact.email.title')}</h3>
            <p className="text-slate text-sm mb-3">{t('contact.email.description')}</p>
            <span className="text-royal font-mono text-sm">contact@praitech.io</span>
          </a>

          {/* Phone */}
          <a 
            href="tel:+48790666444"
            className="rounded-2xl border border-lime/10 p-8 bg-midnight/40 shadow-card card-hover flex flex-col items-center text-center group"
          >
            <div className="w-16 h-16 rounded-xl bg-lime/20 flex items-center justify-center mb-4 group-hover:bg-lime/30 transition-colors">
              <Phone className="w-8 h-8 text-lime" />
            </div>
            <h3 className="text-white font-semibold text-lg mb-2">{t('contact.phone.title')}</h3>
            <p className="text-slate text-sm mb-3">{t('contact.phone.description')}</p>
            <span className="text-lime font-mono text-sm">+48 790 666 444</span>
          </a>
        </div>

        {/* CTA Section */}
        <section className="rounded-2xl border border-lime/10 p-8 md:p-12 bg-gradient-to-br from-royal/10 to-lime/5 text-center max-w-3xl mx-auto">
          <h2 className="text-display-3 mb-4">{t('contact.cta.title')}</h2>
          <p className="text-slate mb-6 max-w-xl mx-auto">{t('contact.cta.description')}</p>
          <MagneticButton onClick={booking.open} variant="primary" size="lg">
            {t('cta.book')}
          </MagneticButton>
        </section>
      </main>
    </>
  );
};

export default Contact;

