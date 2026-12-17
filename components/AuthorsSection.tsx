'use client';
import React, { useState } from 'react';
import { Author, Book, getStoredAuthors, getStoredBooks } from '@/lib/books';
import { ChevronRight } from 'lucide-react';

interface AuthorsSectionProps {
  onSelectBook: (bookId: string) => void;
  refreshKey?: number;
}

export default function AuthorsSection({ onSelectBook, refreshKey = 0 }: AuthorsSectionProps) {
  const authors = getStoredAuthors();
  const books = getStoredBooks();
  
  const [selectedAuthorId, setSelectedAuthorId] = useState<string>(() => authors[0]?.id || '');

  const currentAuthor = authors.find((a) => a.id === selectedAuthorId) || authors[0];
  if (!currentAuthor) return null;

  const authorBooks = books.filter((b) => 
    b.authorIds.includes(currentAuthor.id) || 
    b.authorNames.some(n => n.toLowerCase() === currentAuthor.name.toLowerCase())
  );

  return (
    <section id="autores" className="py-24 bg-[#F5F1E9] border-b border-[#DED7CC]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans text-xs uppercase tracking-[0.25em] text-[#713B40] block mb-2">
            Voces de la Editorial
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-[#20201E] mb-4">
            Nuestros Autores
          </h2>
          <p className="font-sans text-base text-[#77736D]">
            Pensadores, ensayistas y escritores independientes que dan forma al catálogo de Papel de Sobra.
          </p>
        </div>

        {/* Author Tabs Selection */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {authors.map((author) => {
            const isActive = author.id === selectedAuthorId;
            return (
              <button
                key={author.id}
                onClick={() => setSelectedAuthorId(author.id)}
                className={`px-6 py-3 text-sm font-sans tracking-wide transition-all border ${
                  isActive
                    ? 'bg-[#20201E] text-[#FCFAF6] border-[#20201E] shadow-md'
                    : 'bg-[#FCFAF6] text-[#20201E] border-[#DED7CC] hover:border-[#713B40]'
                }`}
              >
                {author.name}
              </button>
            );
          })}
        </div>

        {/* Selected Author Detailed Card */}
        <div className="bg-[#FCFAF6] border border-[#DED7CC] p-8 md:p-12 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Author Photo */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative">
                <div className="absolute -inset-3 bg-[#A38B68]/20 rounded-lg filter blur-md"></div>
                <div className="relative w-64 h-80 overflow-hidden border border-[#DED7CC] shadow-xl bg-[#F5F1E9]">
                  {currentAuthor.photo && (
                    <img
                      src={currentAuthor.photo}
                      alt={currentAuthor.name}
                      className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
                      referrerPolicy="no-referrer"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Author Bio & Books */}
            <div className="lg:col-span-8 space-y-6">
              <div>
                <span className="font-sans text-xs uppercase tracking-[0.2em] text-[#713B40] block mb-1">
                  {currentAuthor.role || 'Autor / Ensayista'}
                </span>
                <h3 className="font-serif text-4xl font-normal text-[#20201E]">
                  {currentAuthor.name}
                </h3>
              </div>

              {currentAuthor.bio && (
                <p className="font-sans text-base md:text-lg text-[#77736D] leading-relaxed">
                  {currentAuthor.bio}
                </p>
              )}

              <div className="pt-6 border-t border-[#DED7CC]">
                <h4 className="font-sans text-xs uppercase tracking-widest text-[#77736D] font-semibold mb-4">
                  Publicaciones en Papel de Sobra ({authorBooks.length})
                </h4>

                {authorBooks.length === 0 ? (
                  <p className="text-sm text-[#77736D] font-sans">No hay publicaciones registradas actualmente para este autor.</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {authorBooks.map((book) => (
                      <div
                        key={book.id}
                        onClick={() => onSelectBook(book.id)}
                        className="bg-[#F5F1E9] p-4 border border-[#DED7CC] flex items-center space-x-4 cursor-pointer group hover:bg-[#FCFAF6] transition-colors"
                      >
                        <div className="w-12 h-16 flex-shrink-0 bg-white shadow-sm overflow-hidden">
                          <img
                            src={book.coverImage}
                            alt={book.title}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="text-[10px] font-sans uppercase tracking-widest text-[#713B40] block">
                            {book.categories[0]}
                          </span>
                          <h5 className="font-serif text-base font-medium text-[#20201E] group-hover:text-[#713B40] truncate">
                            {book.title}
                          </h5>
                          <span className="font-sans text-xs text-[#77736D] block mt-0.5">
                            {book.price.toFixed(2)} €
                          </span>
                        </div>
                        <ChevronRight className="w-4 h-4 text-[#77736D] group-hover:text-[#713B40] transform group-hover:translate-x-1 transition-transform" />
                      </div>
                    ))}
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
