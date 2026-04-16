import React, { useState, useEffect } from 'react';
import { Home, Instagram, Twitter, Menu, Phone, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-dark py-4 shadow-xl' : 'bg-transparent py-8'
      }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-orange rounded-lg">
          <div className="relative">
            <Home className="w-8 h-8 text-white" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-brand-orange rounded-full border-2 border-brand-navy"></div>
          </div>
          <span className="text-2xl font-bold tracking-tighter uppercase">
            G & J <span className="text-white/70 font-light">Roofing</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          <div className="flex items-center gap-6 text-xs font-bold uppercase tracking-widest text-white/80">
            <a href="#services" className="hover:text-brand-orange motion-reduce:transition-none transition-colors focus:outline-none focus:ring-2 focus:ring-brand-orange rounded-sm py-1">Services</a>
            <span className="w-px h-4 bg-white/20"></span>
            <a href="#projects" className="hover:text-brand-orange motion-reduce:transition-none transition-colors focus:outline-none focus:ring-2 focus:ring-brand-orange rounded-sm py-1">Projects</a>
            <span className="w-px h-4 bg-white/20"></span>
            <a href="#reviews" className="hover:text-brand-orange motion-reduce:transition-none transition-colors focus:outline-none focus:ring-2 focus:ring-brand-orange rounded-sm py-1">Reviews</a>
            <span className="w-px h-4 bg-white/20"></span>
            <a href="#faq" className="hover:text-brand-orange motion-reduce:transition-none transition-colors focus:outline-none focus:ring-2 focus:ring-brand-orange rounded-sm py-1">FAQ</a>
          </div>

          <div className="flex items-center gap-4">
            <a href="tel:01785123456" className="flex items-center gap-2 text-brand-orange font-bold hover:scale-105 motion-reduce:transition-none transition-transform focus:outline-none focus:ring-2 focus:ring-brand-orange rounded-sm px-2 py-1">
              <Phone className="w-4 h-4" />
              <span className="hidden xl:inline">01785 123 456</span>
            </a>
            <button className="bg-brand-orange text-white px-6 py-2.5 rounded-lg font-bold uppercase text-xs tracking-widest hover:bg-brand-orange-hover motion-reduce:transition-none transition-all shadow-lg shadow-brand-orange/20 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:ring-offset-2 focus:ring-offset-brand-navy">
              Free Quote
            </button>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="lg:hidden flex items-center gap-4">
          <a href="tel:01785123456" className="p-2 glass rounded-full text-brand-orange focus:outline-none focus:ring-2 focus:ring-brand-orange">
            <Phone className="w-5 h-5" />
          </a>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="focus:outline-none focus:ring-2 focus:ring-brand-orange rounded-lg p-1"
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full glass-dark border-t border-white/10 p-6 flex flex-col gap-6 animate-in slide-in-from-top duration-300">
          <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-bold uppercase tracking-widest focus:outline-none focus:ring-2 focus:ring-brand-orange rounded-sm w-max">Services</a>
          <a href="#projects" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-bold uppercase tracking-widest focus:outline-none focus:ring-2 focus:ring-brand-orange rounded-sm w-max">Projects</a>
          <a href="#reviews" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-bold uppercase tracking-widest focus:outline-none focus:ring-2 focus:ring-brand-orange rounded-sm w-max">Reviews</a>
          <a href="#faq" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-bold uppercase tracking-widest focus:outline-none focus:ring-2 focus:ring-brand-orange rounded-sm w-max">FAQ</a>
          <button className="w-full bg-brand-orange hover:bg-brand-orange-hover text-white py-4 rounded-lg font-bold uppercase tracking-widest focus:outline-none focus:ring-2 focus:ring-brand-orange focus:ring-offset-2 focus:ring-offset-brand-navy motion-reduce:transition-none transition-colors">
            Get A Free Quote
          </button>
        </div>
      )}
    </nav>
  );
}

