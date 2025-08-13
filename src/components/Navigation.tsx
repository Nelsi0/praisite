import React, { useState, useEffect } from 'react';
import MagneticButton from '@/components/MagneticButton';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useI18n } from '@/i18n/i18n';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { useBookingDialog } from '@/components/BookingDialogProvider';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { basePath, t } = useI18n();
  const booking = useBookingDialog();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const { pathname } = useLocation();
  const isActive = (path: string) => pathname.startsWith(basePath(path));

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-midnight/90 backdrop-blur-md border-b border-lime/10' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-6">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:bg-background focus:text-foreground focus:border focus:border-lime px-4 py-2 rounded-md shadow-card z-[60]">
          Skip to content
        </a>
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to={basePath('/')} className="flex items-center space-x-2">
            <div className="text-lime text-2xl font-bold">[</div>
            <span className="text-white text-xl font-bold tracking-tight">PRAI</span>
            <span className="text-slate text-xl font-bold tracking-tight">TECH</span>
            <div className="text-lime text-2xl font-bold">]</div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to={basePath('/solutions')}
              className={`text-white transition-colors duration-200 relative group ${isActive('/solutions') ? 'text-lime' : 'hover:text-lime'}`}
              aria-current={isActive('/solutions') ? 'page' : undefined}
            >
              {t('nav.solutions')}
              <div className={`absolute -bottom-1 left-0 h-0.5 bg-royal transition-all duration-300 ${isActive('/solutions') ? 'w-full' : 'w-0 group-hover:w-full'}`}></div>
            </Link>
            <Link
              to={basePath('/products')}
              className={`text-white transition-colors duration-200 relative group ${isActive('/products') ? 'text-lime' : 'hover:text-lime'}`}
              aria-current={isActive('/products') ? 'page' : undefined}
            >
              {t('nav.products')}
              <div className={`absolute -bottom-1 left-0 h-0.5 bg-royal transition-all duration-300 ${isActive('/products') ? 'w-full' : 'w-0 group-hover:w-full'}`}></div>
            </Link>
            <Link
              to={basePath('/case-studies')}
              className={`text-white transition-colors duration-200 relative group ${isActive('/case-studies') ? 'text-lime' : 'hover:text-lime'}`}
              aria-current={isActive('/case-studies') ? 'page' : undefined}
            >
              {t('nav.caseStudies')}
              <div className={`absolute -bottom-1 left-0 h-0.5 bg-royal transition-all duration-300 ${isActive('/case-studies') ? 'w-full' : 'w-0 group-hover:w-full'}`}></div>
            </Link>
            <Link
              to={basePath('/academy')}
              className={`text-white transition-colors duration-200 relative group ${isActive('/academy') ? 'text-lime' : 'hover:text-lime'}`}
              aria-current={isActive('/academy') ? 'page' : undefined}
            >
              {t('nav.academy')}
              <div className={`absolute -bottom-1 left-0 h-0.5 bg-royal transition-all duration-300 ${isActive('/academy') ? 'w-full' : 'w-0 group-hover:w-full'}`}></div>
            </Link>
            <Link
              to={basePath('/blog')}
              className={`text-white transition-colors duration-200 relative group ${isActive('/blog') ? 'text-lime' : 'hover:text-lime'}`}
              aria-current={isActive('/blog') ? 'page' : undefined}
            >
              {t('nav.blog')}
              <div className={`absolute -bottom-1 left-0 h-0.5 bg-royal transition-all duration-300 ${isActive('/blog') ? 'w-full' : 'w-0 group-hover:w-full'}`}></div>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <LanguageSwitcher />
            {/* CTA Button */}
            <MagneticButton onClick={booking.open} variant="primary" size="default">
              {t('cta.book')}
            </MagneticButton>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-white hover:text-lime transition-colors h-11 w-11 inline-flex items-center justify-center"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-midnight/95 backdrop-blur-md border-b border-lime/10 pb-[calc(env(safe-area-inset-bottom,0)+1rem)]">
            <div className="px-6 py-6 space-y-6">
              <Link to={basePath('/solutions')} className="block text-white hover:text-lime transition-colors py-3" onClick={() => setIsOpen(false)}>{t('nav.solutions')}</Link>
              <Link to={basePath('/products')} className="block text-white hover:text-lime transition-colors py-3" onClick={() => setIsOpen(false)}>{t('nav.products')}</Link>
              <Link to={basePath('/case-studies')} className="block text-white hover:text-lime transition-colors py-3" onClick={() => setIsOpen(false)}>{t('nav.caseStudies')}</Link>
              <Link to={basePath('/academy')} className="block text-white hover:text-lime transition-colors py-3" onClick={() => setIsOpen(false)}>{t('nav.academy')}</Link>
              <Link to={basePath('/blog')} className="block text-white hover:text-lime transition-colors py-3" onClick={() => setIsOpen(false)}>{t('nav.blog')}</Link>
              <div className="pt-4 flex flex-col gap-4 items-stretch">
                <LanguageSwitcher />
                <MagneticButton onClick={() => { setIsOpen(false); booking.open(); }} variant="primary" size="default" className="w-full whitespace-normal sm:whitespace-nowrap">
                  {t('cta.book')}
                </MagneticButton>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;