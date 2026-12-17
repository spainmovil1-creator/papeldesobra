'use client';
import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Book, getStoredBooks } from '@/lib/books';

interface HeroProps {
  onExploreCatalog: () => void;
  onSelectBook: (bookId: string) => void;
}

export default function Hero({ onExploreCatalog, onSelectBook }: HeroProps) {
  const [books] = useState<Book[]>(() => getStoredBooks());

  const featuredBooksForHero = books.slice(0, 3);
  if (featuredBooksForHero.length === 0) return null;

  return (
    <section id="inicio" className="pt-32 pb-20 md:pt-40 md:pb-28 bg-[#F5F1E9] overflow-hidden relative border-b border-[#DED7CC]">
      <div className="absolute inset-0 opacity-40 pointer-events-none bg-[radial-gradient(#A38B68_1px,transparent_1px)] [background-size:24px_24px]"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-8">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#DED7CC]/40 border border-[#A38B68]/30">
              <span className="w-1.5 h-1.5 rounded-full bg-[#713B40]"></span>
              <span className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-[#713B40]">
                Editorial Independiente
              </span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal leading-[1.08] tracking-tight text-[#20201E]">
              «Libros para entender el presente»
            </h1>

            <p className="font-sans text-lg md:text-xl text-[#77736D] leading-relaxed max-w-xl">
              Publicamos libros que explican, cuestionan y acompañan. Obras con ideas propias, escritas para lectores que buscan algo más que pasar páginas.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-5 pt-2">
              <button
                onClick={onExploreCatalog}
                className="inline-flex items-center justify-center space-x-3 px-8 py-4 bg-[#20201E] text-[#FCFAF6] font-sans text-sm font-medium tracking-wider uppercase rounded-none hover:bg-[#713B40] transition-colors shadow-sm group cursor-pointer"
              >
                <span>Explorar catálogo</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              
              <a
                href="#editorial"
                className="inline-flex items-center justify-center space-x-2 px-6 py-4 bg-transparent text-[#20201E] border border-[#20201E]/30 font-sans text-sm font-medium tracking-wider uppercase rounded-none hover:border-[#20201E] transition-colors"
              >
                Nuestra filosofía
              </a>
            </div>

            <div className="pt-8 border-t border-[#DED7CC] grid grid-cols-3 gap-6">
              <div>
                <span className="font-serif text-3xl md:text-4xl text-[#20201E] block">+{books.length}</span>
                <span className="font-sans text-xs text-[#77736D] uppercase tracking-wider block mt-1">Títulos Vivos</span>
              </div>
              <div>
                <span className="font-serif text-3xl md:text-4xl text-[#20201E] block">3</span>
                <span className="font-sans text-xs text-[#77736D] uppercase tracking-wider block mt-1">Autores</span>
              </div>
              <div>
                <span className="font-serif text-3xl md:text-4xl text-[#20201E] block">100%</span>
                <span className="font-sans text-xs text-[#77736D] uppercase tracking-wider block mt-1">Independiente</span>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Book Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div className="absolute -inset-4 bg-[#DED7CC]/50 rounded-2xl filter blur-xl -z-10 transform -rotate-1"></div>
              
              <div className="grid grid-cols-12 gap-4 items-center relative py-6">
                
                {/* Main Featured Hero Book */}
                <div 
                  onClick={() => onSelectBook(featuredBooksForHero[0].id)}
                  className="col-span-8 col-start-2 group cursor-pointer transition-all duration-500 hover:-translate-y-2"
                >
                  <div className="bg-[#FCFAF6] p-4 shadow-2xl border border-[#DED7CC] relative">
                    <div className="absolute top-3 right-3 bg-[#713B40] text-[#FCFAF6] text-[10px] font-sans uppercase tracking-widest px-2.5 py-1 z-10 shadow">
                      Novedad
                    </div>
                    <div className="aspect-[3/4] relative overflow-hidden bg-[#FCFAF6] mb-3 flex items-center justify-center border border-[#DED7CC]/50">
                      <img
                        src={featuredBooksForHero[0].coverImage}
                        alt={featuredBooksForHero[0].title}
                        className="object-contain w-full h-full p-2 transform group-hover:scale-105 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <span className="font-sans text-[11px] uppercase tracking-widest text-[#713B40] block mb-1">
                      {featuredBooksForHero[0].categories[0]}
                    </span>
                    <h3 className="font-serif text-xl font-medium text-[#20201E] group-hover:text-[#713B40] transition-colors">
                      {featuredBooksForHero[0].title}
                    </h3>
                    <p className="font-sans text-xs text-[#77736D] mt-0.5">
                      {featuredBooksForHero[0].authorNames.join(', ')}
                    </p>
                  </div>
                </div>

                {/* Secondary overlapping book left */}
                {featuredBooksForHero[1] && (
                  <div 
                    onClick={() => onSelectBook(featuredBooksForHero[1].id)}
                    className="col-span-6 absolute -bottom-8 -left-4 sm:-left-8 z-20 group cursor-pointer transition-all duration-500 hover:-translate-y-2 hidden sm:block w-48"
                  >
                    <div className="bg-[#FCFAF6] p-3 shadow-xl border border-[#DED7CC]">
                      <div className="aspect-[3/4] relative overflow-hidden bg-[#FCFAF6] mb-2 flex items-center justify-center border border-[#DED7CC]/50">
                        <img
                          src={featuredBooksForHero[1].coverImage}
                          alt={featuredBooksForHero[1].title}
                          className="object-contain w-full h-full p-1.5 transform group-hover:scale-105 transition-transform duration-700"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <h4 className="font-serif text-base font-medium text-[#20201E] truncate">
                        {featuredBooksForHero[1].title}
                      </h4>
                      <p className="font-sans text-[10px] text-[#77736D]">
                        {featuredBooksForHero[1].authorNames.join(', ')}
                      </p>
                    </div>
                  </div>
                )}

                {/* Secondary overlapping book right */}
                {featuredBooksForHero[2] && (
                  <div 
                    onClick={() => onSelectBook(featuredBooksForHero[2].id)}
                    className="col-span-6 absolute -top-6 -right-2 sm:-right-6 z-20 group cursor-pointer transition-all duration-500 hover:-translate-y-2 hidden sm:block w-44"
                  >
                    <div className="bg-[#FCFAF6] p-3 shadow-xl border border-[#DED7CC]">
                      <div className="aspect-[3/4] relative overflow-hidden bg-[#FCFAF6] mb-2 flex items-center justify-center border border-[#DED7CC]/50">
                        <img
                          src={featuredBooksForHero[2].coverImage}
                          alt={featuredBooksForHero[2].title}
                          className="object-contain w-full h-full p-1.5 transform group-hover:scale-105 transition-transform duration-700"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <h4 className="font-serif text-base font-medium text-[#20201E] truncate">
                        {featuredBooksForHero[2].title}
                      </h4>
                      <p className="font-sans text-[10px] text-[#77736D]">
                        {featuredBooksForHero[2].authorNames.join(', ')}
                      </p>
                    </div>
                  </div>
                )}

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
