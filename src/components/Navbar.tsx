import React, { useState, useEffect } from 'react';
import { Phone, Menu, X, Calendar } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Accueil', href: '#accueil' },
    { label: 'Prestations', href: '#prestations' },
    { label: 'Méthode', href: '#methodologie' },
    { label: 'À propos', href: '#a-propos' },
    { label: 'Tarifs', href: '#tarifs' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'glass-nav shadow-sm py-3 border-b border-gray-200/50'
          : 'bg-[#FAFAF7]/90 backdrop-blur-md py-4 border-b border-transparent'
      }`}
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <nav className="flex items-center justify-between gap-6">
          {/* Zone 1: Brand Title (One single line) */}
          <a href="#accueil" className="shrink-0 flex items-center group">
            <span className="font-serif tracking-wider text-2xl font-bold text-[#1B2A4A] group-hover:text-[#3DBDBB] transition-colors">
              ANIMA&apos;RA
            </span>
          </a>

          {/* Zone 2: Nav Links (single line, 4-6 items) */}
          <ul className="hidden lg:flex items-center space-x-7 text-xs font-semibold uppercase tracking-widest text-[#1B2A4A]">
            {navLinks.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="hover:text-[#3DBDBB] transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Zone 3: Primary Actions (1-2 actions) */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <a
              href="tel:0630171994"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-[#1B2A4A] bg-white border border-gray-200 hover:border-[#3DBDBB] transition shadow-2xs whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#3DBDBB]" />
              <span>06 30 17 19 94</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-white bg-[#1B2A4A] hover:bg-[#3DBDBB] transition shadow-xs whitespace-nowrap"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Contact</span>
            </a>
          </div>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 rounded-xl text-[#1B2A4A] hover:bg-gray-100 transition cursor-pointer"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-200 shadow-xl px-6 py-6 space-y-4 animate-fade-in">
          <ul className="space-y-3 text-sm font-semibold uppercase tracking-wider text-[#1B2A4A]">
            {navLinks.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 hover:text-[#3DBDBB] transition"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="pt-4 border-t border-gray-100 flex flex-col gap-3">
            <a
              href="tel:0630171994"
              className="w-full py-3 rounded-xl bg-gray-100 text-[#1B2A4A] text-xs font-bold flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-[#3DBDBB]" />
              <span>Appeler le 06 30 17 19 94</span>
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 rounded-xl bg-[#1B2A4A] text-white text-xs font-bold uppercase tracking-widest text-center"
            >
              Prendre Contact
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
