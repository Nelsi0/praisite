import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-midnight/90 backdrop-blur-md border-b border-lime/10' : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="text-lime text-2xl font-bold">[</div>
            <span className="text-white text-xl font-bold tracking-tight">PRAI</span>
            <span className="text-slate text-xl font-bold tracking-tight">TECH</span>
            <div className="text-lime text-2xl font-bold">]</div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#solutions" className="text-white hover:text-lime transition-colors duration-200 relative group">
              Solutions
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-lime transition-all duration-300 group-hover:w-full"></div>
            </a>
            <a href="#products" className="text-white hover:text-lime transition-colors duration-200 relative group">
              Products
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-lime transition-all duration-300 group-hover:w-full"></div>
            </a>
            <a href="#case-studies" className="text-white hover:text-lime transition-colors duration-200 relative group">
              Case Studies
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-lime transition-all duration-300 group-hover:w-full"></div>
            </a>
            <a href="#academy" className="text-white hover:text-lime transition-colors duration-200 relative group">
              Academy
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-lime transition-all duration-300 group-hover:w-full"></div>
            </a>
            <a href="#blog" className="text-white hover:text-lime transition-colors duration-200 relative group">
              Blog
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-lime transition-all duration-300 group-hover:w-full"></div>
            </a>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button variant="primary" size="default">
              Book a Consult
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-white hover:text-lime transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-midnight/95 backdrop-blur-md border-b border-lime/10">
            <div className="px-6 py-6 space-y-6">
              <a href="#solutions" className="block text-white hover:text-lime transition-colors">Solutions</a>
              <a href="#products" className="block text-white hover:text-lime transition-colors">Products</a>
              <a href="#case-studies" className="block text-white hover:text-lime transition-colors">Case Studies</a>
              <a href="#academy" className="block text-white hover:text-lime transition-colors">Academy</a>
              <a href="#blog" className="block text-white hover:text-lime transition-colors">Blog</a>
              <div className="pt-4">
                <Button variant="primary" size="default" className="w-full">
                  Book a Consult
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;