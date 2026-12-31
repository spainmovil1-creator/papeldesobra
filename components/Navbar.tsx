'use client';
import React, { useState, useEffect } from 'react';
import { Menu, X, Search } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  onOpenSearch: () => void;
}

export default function Navbar({ activeSection, setActiveSection, onOpenSearch }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'novedades', label: 'Novedades' },
    { id: 'catalogo', label: 'Catálogo' },
    { id: 'editorial', label: 'La editorial' },
    { id: 'contacto', label: 'Contacto' },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled
          ? 'bg-[#FCFAF6]/95 backdrop-blur-md py-3 shadow-sm border-[#DED7CC]'
          : 'bg-[#F5F1E9]/90 backdrop-blur-sm py-5 border-[#DED7CC]/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Brand / Logo (Using original logo image) */}
        <button
          onClick={() => handleNavClick('inicio')}
          className="flex items-center space-x-3 text-left group focus:outline-none"
        >
          <img
            src="/images/logo-papel-de-sobra.jpeg"
            alt="Papel de Sobra Logo"
            className="h-12 md:h-16 w-auto object-contain"
            referrerPolicy="no-referrer"
          />
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-sm tracking-wide transition-all relative py-1 font-sans ${
                  isActive
                    ? 'text-[#713B40] font-medium'
                    : 'text-[#20201E]/80 hover:text-[#713B40]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#713B40]" />
                )}
              </button>
            );
          })}
          <a
            href="/lecturas/"
            className="text-sm tracking-wide transition-all relative py-1 font-sans text-[#20201E]/80 hover:text-[#713B40]"
          >
            Lecturas
          </a>
          <a
            href="/proximos-lanzamientos/"
            className="text-sm tracking-wide transition-all relative py-1 font-sans text-[#20201E]/80 hover:text-[#713B40]"
          >
            Próximos lanzamientos
          </a>
        </nav>

        {/* Actions */}
        <div className="flex items-center space-x-3">
          <button
            onClick={onOpenSearch}
            className="p-2 text-[#20201E] hover:text-[#713B40] transition-colors rounded-full hover:bg-[#DED7CC]/30"
            aria-label="Buscar en el catálogo"
            title="Buscar libros"
          >
            <Search className="w-5 h-5" />
          </button>


          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#20201E] hover:text-[#713B40] transition-colors"
            aria-label="Menú principal"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-[#FCFAF6] border-b border-[#DED7CC] shadow-xl py-6 px-8 animate-fadeIn">
          <nav className="flex flex-col space-y-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-left text-lg font-serif py-2 border-b border-[#DED7CC]/40 transition-colors ${
                  activeSection === item.id
                    ? 'text-[#713B40] font-semibold pl-2 border-l-2 border-l-[#713B40]'
                    : 'text-[#20201E]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <a
              href="/lecturas/"
              className="text-left text-lg font-serif py-2 border-b border-[#DED7CC]/40 transition-colors text-[#20201E]"
            >
              Lecturas
            </a>
            <a
              href="/proximos-lanzamientos/"
              className="text-left text-lg font-serif py-2 border-b border-[#DED7CC]/40 transition-colors text-[#20201E]"
            >
              Próximos lanzamientos
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
