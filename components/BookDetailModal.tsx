'use client';
import React from 'react';
import { Book, Author, getStoredBooks, getStoredAuthors } from '@/lib/books';
import { X, ExternalLink } from 'lucide-react';

interface BookDetailModalProps {
  bookId: string | null;
  onClose: () => void;
  onSelectAuthor: (authorId: string) => void;
}

export default function BookDetailModal({ bookId, onClose, onSelectAuthor }: BookDetailModalProps) {
  const books = getStoredBooks();
  const authors = getStoredAuthors();

  const book = bookId ? books.find((b) => b.id === bookId) || null : null;
  const author = book && book.authorIds.length > 0 ? authors.find((a) => a.id === book.authorIds[0]) || null : null;

  if (!bookId || !book) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-[#20201E]/70 backdrop-blur-sm animate-fadeIn overflow-y-auto">
      <div 
        className="bg-[#FCFAF6] border border-[#DED7CC] max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 bg-[#F5F1E9] text-[#20201E] hover:bg-[#713B40] hover:text-[#FCFAF6] transition-colors border border-[#DED7CC]"
          aria-label="Cerrar modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 p-6 md:p-12">
          
          {/* Left Column: Cover & Price */}
          <div className="md:col-span-5 flex flex-col items-center">
            <div className="w-full bg-[#F5F1E9] p-6 border border-[#DED7CC] shadow-inner mb-6">
              <div className="aspect-[3/4] relative overflow-hidden shadow-lg bg-white flex items-center justify-center p-3 border border-[#DED7CC]/40">
                <img
                  src={book.coverImage}
                  alt={book.title}
                  className="object-contain w-full h-full"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div className="w-full bg-[#F5F1E9] p-4 border border-[#DED7CC] space-y-3">
              <div className="flex justify-between items-center text-sm font-sans">
                <span className="text-[#77736D]">Precio Edición:</span>
                <span className="font-serif text-2xl font-semibold text-[#20201E]">{book.price.toFixed(2)} €</span>
              </div>
              <a
                href={book.amazonUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center space-x-2 py-3.5 bg-[#20201E] text-[#FCFAF6] font-sans text-xs uppercase tracking-wider hover:bg-[#713B40] transition-colors text-center shadow-sm"
              >
                <span>Comprar en Amazon</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Information */}
          <div className="md:col-span-7 space-y-6">
            <div>
              <span className="inline-block px-3 py-1 bg-[#F5F1E9] border border-[#DED7CC] text-[#713B40] text-xs font-sans uppercase tracking-widest mb-3">
                {book.categories.join(', ')}
              </span>
              <h2 className="font-serif text-3xl md:text-4xl text-[#20201E] font-normal leading-tight">
                {book.title}
              </h2>
              {book.subtitle && (
                <p className="font-serif italic text-xl text-[#713B40] mt-1">
                  {book.subtitle}
                </p>
              )}
            </div>

            <div className="flex items-center space-x-2 text-sm font-sans text-[#77736D] py-3 border-y border-[#DED7CC]">
              <span>Autor:</span>
              <span className="text-[#20201E] font-medium">
                {book.authorNames.join(', ')}
              </span>
            </div>

            <div className="space-y-4">
              <h4 className="font-sans text-xs uppercase tracking-widest text-[#77736D] font-semibold">
                Sinopsis editorial
              </h4>
              <p className="font-sans text-sm md:text-base text-[#20201E] leading-relaxed">
                {book.longDescription || book.description}
              </p>
            </div>

            {/* Characteristics Grid */}
            <div className="pt-4 border-t border-[#DED7CC]">
              <h4 className="font-sans text-xs uppercase tracking-widest text-[#77736D] font-semibold mb-3">
                Ficha Técnica
              </h4>
              <div className="grid grid-cols-2 gap-3 text-xs font-sans">
                {book.pages && (
                  <div className="bg-[#F5F1E9] p-3 border border-[#DED7CC]">
                    <span className="text-[#77736D] block uppercase tracking-wider mb-0.5">Páginas</span>
                    <span className="font-medium text-[#20201E]">{book.pages}</span>
                  </div>
                )}
                <div className="bg-[#F5F1E9] p-3 border border-[#DED7CC]">
                  <span className="text-[#77736D] block uppercase tracking-wider mb-0.5">Formato</span>
                  <span className="font-medium text-[#20201E]">{book.format || 'Rústica'}</span>
                </div>
                <div className="bg-[#F5F1E9] p-3 border border-[#DED7CC]">
                  <span className="text-[#77736D] block uppercase tracking-wider mb-0.5">Dimensiones</span>
                  <span className="font-medium text-[#20201E]">15 x 23 cm</span>
                </div>
                {book.isbn && (
                  <div className="bg-[#F5F1E9] p-3 border border-[#DED7CC]">
                    <span className="text-[#77736D] block uppercase tracking-wider mb-0.5">ISBN</span>
                    <span className="font-medium text-[#20201E]">{book.isbn}</span>
                  </div>
                )}
              </div>
            </div>

            {author && (
              <div className="bg-[#F5F1E9] p-4 border border-[#DED7CC] mt-6 flex items-center space-x-4">
                {author.photo && (
                  <img
                    src={author.photo}
                    alt={author.name}
                    className="w-12 h-12 rounded-full object-cover border border-[#A38B68]"
                    referrerPolicy="no-referrer"
                  />
                )}
                <div>
                  <span className="font-sans text-[10px] uppercase tracking-widest text-[#713B40] block">
                    Sobre el autor
                  </span>
                  <button
                    onClick={() => {
                      onClose();
                      onSelectAuthor(author.id);
                    }}
                    className="font-serif text-lg text-[#20201E] hover:text-[#713B40] font-medium text-left"
                  >
                    {author.name} &rarr;
                  </button>
                </div>
              </div>
            )}

          </div>

        </div>
      </div>
    </div>
  );
}
