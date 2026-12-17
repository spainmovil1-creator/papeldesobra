'use client';
import React, { useState } from 'react';
import { Book, getStoredBooks } from '@/lib/books';
import { ArrowUpRight } from 'lucide-react';

interface NovedadesProps {
  onSelectBook: (bookId: string) => void;
}

export default function Novedades({ onSelectBook }: NovedadesProps) {
  const [newBooks] = useState<Book[]>(() => {
    const books = getStoredBooks();
    const filtered = books.filter((b) => b.isNew || b.featured).slice(0, 3);
    return filtered.length > 0 ? filtered : books.slice(0, 3);
  });

  return (
    <section className="py-24 bg-[#F5F1E9] border-b border-[#DED7CC]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <span className="font-sans text-xs uppercase tracking-[0.25em] text-[#713B40] block mb-2">
              Últimas Publicaciones
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-[#20201E]">
              Novedades Editoriales
            </h2>
          </div>
          <p className="font-sans text-sm text-[#77736D] max-w-md mt-4 md:mt-0">
            Obras recientes cuidadas tipográficamente para ofrecer una experiencia de lectura exigente y estimulante.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newBooks.map((book) => (
            <div
              key={book.id}
              onClick={() => onSelectBook(book.id)}
              className="group bg-[#FCFAF6] border border-[#DED7CC] p-6 flex flex-col justify-between cursor-pointer hover:shadow-xl transition-all duration-300 relative"
            >
              <div>
                <div className="aspect-[3/4] relative overflow-hidden bg-[#FCFAF6] mb-6 flex items-center justify-center p-2 border border-[#DED7CC]/40">
                  <img
                    src={book.coverImage}
                    alt={book.title}
                    className="object-contain w-full h-full transform group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-[#FCFAF6]/90 backdrop-blur-sm px-3 py-1 text-[10px] font-sans uppercase tracking-widest text-[#713B40] border border-[#DED7CC]">
                    {book.categories[0]}
                  </div>
                </div>

                <div className="flex items-start justify-between">
                  <h3 className="font-serif text-2xl font-medium text-[#20201E] group-hover:text-[#713B40] transition-colors">
                    {book.title}
                  </h3>
                  <ArrowUpRight className="w-5 h-5 text-[#77736D] group-hover:text-[#713B40] transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0 mt-1" />
                </div>

                <p className="font-sans text-xs uppercase tracking-wider text-[#77736D] mt-1 mb-4">
                  {book.authorNames.join(', ')}
                </p>

                <p className="font-sans text-sm text-[#77736D] line-clamp-3 leading-relaxed">
                  {book.description}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#DED7CC]/60 flex items-center justify-between">
                <span className="font-serif text-lg font-medium text-[#20201E]">
                  {book.price.toFixed(2)} €
                </span>
                <span className="font-sans text-xs uppercase tracking-wider text-[#713B40] font-medium group-hover:underline">
                  Ver Ficha &rarr;
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
