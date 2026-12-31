'use client';
import React from 'react';
import { Instagram, Facebook, Music2, Youtube, Mail, ArrowUp } from 'lucide-react';

interface FooterProps {
  setActiveSection: (section: string) => void;
}

export default function Footer({ setActiveSection }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#20201E] text-[#FCFAF6] py-16 border-t border-[#A38B68]/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#FCFAF6]/10">
          
          {/* Brand Info with negative logo blend */}
          <div className="md:col-span-5 space-y-4">
            <div className="py-1 inline-block">
              <img
                src="/images/logo-papel-de-sobra.jpeg"
                alt="Papel de Sobra Logo"
                className="h-24 w-auto object-contain filter invert contrast-150 brightness-125 mix-blend-screen"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="font-sans text-sm text-[#FCFAF6]/70 max-w-sm leading-relaxed pt-2">
              «Porque si un libro no merece tu tiempo, es papel de sobra». Libros claros, bien estructurados y pensados para el lector.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-[#A38B68] font-semibold">
              Navegación
            </h4>
            <ul className="space-y-2.5 font-sans text-sm text-[#FCFAF6]/80">
              <li>
                <a href="#inicio" onClick={() => setActiveSection('inicio')} className="hover:text-[#FCFAF6] transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#novedades" onClick={() => setActiveSection('novedades')} className="hover:text-[#FCFAF6] transition-colors">
                  Novedades
                </a>
              </li>
              <li>
                <a href="#catalogo" onClick={() => setActiveSection('catalogo')} className="hover:text-[#FCFAF6] transition-colors">
                  Catálogo
                </a>
              </li>
              <li>
                <a href="#editorial" onClick={() => setActiveSection('editorial')} className="hover:text-[#FCFAF6] transition-colors">
                  La editorial
                </a>
              </li>
              <li>
                <a href="#contacto" onClick={() => setActiveSection('contacto')} className="hover:text-[#FCFAF6] transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Legal & Social */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-sans text-xs uppercase tracking-[0.2em] text-[#A38B68] font-semibold">
              Contacto y Redes
            </h4>
            <ul className="space-y-2.5 font-sans text-sm text-[#FCFAF6]/80">
              <li>
                <a href="https://www.instagram.com/papel_de_sobra/" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 hover:text-[#FCFAF6] transition-colors">
                  <Instagram className="w-4 h-4 text-[#A38B68]" />
                  <span>Instagram (@papel_de_sobra)</span>
                </a>
              </li>
              <li>
                <a href="https://www.facebook.com/profile.php?id=61597995111510" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 hover:text-[#FCFAF6] transition-colors">
                  <Facebook className="w-4 h-4 text-[#A38B68]" />
                  <span>Facebook (Papel de Sobra)</span>
                </a>
              </li>
              <li>
                <a href="https://www.tiktok.com/@papel_de_sobra" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 hover:text-[#FCFAF6] transition-colors">
                  <Music2 className="w-4 h-4 text-[#A38B68]" />
                  <span>TikTok (@papel_de_sobra)</span>
                </a>
              </li>
              <li>
                <a href="https://www.youtube.com/@PAPELDESOBRA" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 hover:text-[#FCFAF6] transition-colors">
                  <Youtube className="w-4 h-4 text-[#A38B68]" />
                  <span>YouTube (@PAPELDESOBRA)</span>
                </a>
              </li>
              <li>
                <a href="mailto:papeldesobra@protonmail.com" className="flex items-center space-x-2 hover:text-[#FCFAF6] transition-colors">
                  <Mail className="w-4 h-4 text-[#A38B68]" />
                  <span>papeldesobra@protonmail.com</span>
                </a>
              </li>
              <li className="pt-2">
                <span className="text-xs text-[#FCFAF6]/50 block">
                  Política de Privacidad · Aviso Legal
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-sans text-[#FCFAF6]/60">
          <p>
            &copy; {new Date().getFullYear()} Papel de Sobra. Todos los derechos reservados.
          </p>
          <button
            onClick={scrollToTop}
            className="mt-4 sm:mt-0 flex items-center space-x-2 text-[#FCFAF6]/80 hover:text-[#FCFAF6] transition-colors"
          >
            <span>Volver arriba</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

      </div>
    </footer>
  );
}
