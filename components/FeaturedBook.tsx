'use client';
import React, { useState } from 'react';
import { Book, getStoredBooks } from '@/lib/books';
import { ExternalLink, CheckCircle2 } from 'lucide-react';

interface FeaturedBookProps {
  onSelectBook: (bookId: string) => void;
}

export default function FeaturedBook({ onSelectBook }: FeaturedBookProps) {
  const [featuredBook] = useState<Book | null>(() => {
    const books = getStoredBooks();
    return books.find((b) => b.featured) || books[0] || null;
  });

  if (!featuredBook) return null;

  return (
    <section className="py-24 bg-[#FCFAF6] border-b border-[#DED7CC] relative overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 text-[#F5F1E9] font-serif text-[18vw] font-bold select-none pointer-events-none -z-0 leading-none opacity-60">
        SOBRA
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-16 border-b border-[#DED7CC] pb-6">
          <div>
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[#713B40] block mb-2">
              Libro Destacado del Mes
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-[#20201E]">
              Obra Fundamental
            </h2>
          </div>
          <div className="mt-4 md:mt-0">
            <span className="font-sans text-xs tracking-wider text-[#77736D] uppercase bg-[#F5F1E9] px-4 py-2 border border-[#DED7CC]">
              Edición Coleccionista con Solapas
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Large Cover Column */}
          <div className="lg:col-span-5 flex justify-center">
            <div 
              onClick={() => onSelectBook(featuredBook.id)}
              className="relative group cursor-pointer w-full max-w-md"
            >
              <div className="absolute -inset-3 bg-[#A38B68]/20 filter blur-lg rounded-lg transition-all group-hover:bg-[#713B40]/20"></div>
              <div className="bg-[#F5F1E9] p-6 shadow-2xl border border-[#DED7CC] relative transform transition-transform duration-500 group-hover:-translate-y-2">
                <div className="aspect-[3/4] relative overflow-hidden shadow-md bg-white flex items-center justify-center p-2 border border-[#DED7CC]/40">
                  <img
                    src={featuredBook.coverImage}
                    alt={featuredBook.title}
                    className="object-contain w-full h-full transform group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="mt-6 flex items-center justify-between text-xs font-sans text-[#77736D]">
                  <span>ISBN: {featuredBook.isbn || '978-84-94800-11-2'}</span>
                  <span className="font-serif text-lg font-medium text-[#20201E]">
                    {featuredBook.price.toFixed(2)} €
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Editorial Info Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-block px-3 py-1 bg-[#F5F1E9] border border-[#DED7CC] text-[#713B40] text-xs font-sans uppercase tracking-widest">
              {featuredBook.categories.join(', ')}
            </div>

            <h3 className="font-serif text-4xl sm:text-5xl font-normal text-[#20201E] leading-tight">
              {featuredBook.title}
            </h3>

            {featuredBook.subtitle && (
              <p className="font-serif italic text-xl md:text-2xl text-[#713B40]">
                {featuredBook.subtitle}
              </p>
            )}

            <div className="flex items-center space-x-3 text-sm font-sans text-[#77736D] py-2 border-y border-[#DED7CC]/60">
              <span className="font-semibold text-[#20201E]">Autor: {featuredBook.authorNames.join(', ')}</span>
              {featuredBook.pages && (
                <>
                  <span>•</span>
                  <span>{featuredBook.pages} páginas</span>
                </>
              )}
            </div>

            <p className="font-sans text-base md:text-lg text-[#77736D] leading-relaxed">
              {featuredBook.longDescription || featuredBook.description}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 pb-2 text-xs font-sans text-[#20201E]">
              <div className="bg-[#F5F1E9] p-3 border border-[#DED7CC]">
                <span className="block text-[#77736D] uppercase tracking-wider mb-1">Formato</span>
                <span className="font-medium">{featuredBook.format || 'Rústica'}</span>
              </div>
              <div className="bg-[#F5F1E9] p-3 border border-[#DED7CC]">
                <span className="block text-[#77736D] uppercase tracking-wider mb-1">Dimensiones</span>
                <span className="font-medium">15 x 23 cm</span>
              </div>
              <div className="bg-[#F5F1E9] p-3 border border-[#DED7CC] col-span-2 sm:col-span-1">
                <span className="block text-[#77736D] uppercase tracking-wider mb-1">Valoración</span>
                <span className="font-medium flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#713B40]" /> Crítica Destacada
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
              <button
                onClick={() => onSelectBook(featuredBook.id)}
                className="px-8 py-4 bg-[#20201E] text-[#FCFAF6] font-sans text-sm font-medium tracking-wider uppercase rounded-none hover:bg-[#713B40] transition-colors text-center"
              >
                Ver ficha editorial completa
              </button>

              <a
                href={featuredBook.amazonUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center space-x-2 px-8 py-4 bg-transparent border border-[#20201E] text-[#20201E] font-sans text-sm font-medium tracking-wider uppercase rounded-none hover:bg-[#20201E] hover:text-[#FCFAF6] transition-colors"
              >
                <span>Comprar en Amazon</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
