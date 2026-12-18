'use client';
import React, { useState } from 'react';
import { Book, getStoredBooks } from '@/lib/books';
import { Search, X, ArrowRight } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectBook: (bookId: string) => void;
}

export default function SearchModal({ isOpen, onClose, onSelectBook }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [books] = useState<Book[]>(() => getStoredBooks());

  if (!isOpen) return null;

  const results = query.trim() === '' ? [] : books.filter((book) => 
    book.title.toLowerCase().includes(query.toLowerCase()) ||
    (book.subtitle && book.subtitle.toLowerCase().includes(query.toLowerCase())) ||
    book.authorNames.some(n => n.toLowerCase().includes(query.toLowerCase())) ||
    book.categories.some(c => c.toLowerCase().includes(query.toLowerCase())) ||
    book.description.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-[#20201E]/70 backdrop-blur-sm animate-fadeIn" onClick={onClose}>
      <div 
        className="bg-[#FCFAF6] border border-[#DED7CC] max-w-2xl w-full p-6 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-[#DED7CC]">
          <div className="flex items-center space-x-3 flex-1 mr-4">
            <Search className="w-5 h-5 text-[#77736D]" />
            <input
              type="text"
              autoFocus
              placeholder="Buscar título, autor o concepto..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent font-serif text-2xl text-[#20201E] placeholder-[#77736D]/60 focus:outline-none"
            />
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#20201E] hover:text-[#713B40] transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {query.trim() !== '' && (
          <div className="pt-6 max-h-[60vh] overflow-y-auto space-y-3">
            <span className="font-sans text-xs uppercase tracking-wider text-[#77736D] block mb-2">
              Resultados de búsqueda ({results.length})
            </span>

            {results.length === 0 ? (
              <p className="font-sans text-sm text-[#77736D] py-8 text-center">
                No se encontraron coincidencias para &laquo;{query}&raquo;.
              </p>
            ) : (
              results.map((book) => (
                <div
                  key={book.id}
                  onClick={() => {
                    onClose();
                    onSelectBook(book.id);
                  }}
                  className="p-4 bg-[#F5F1E9] border border-[#DED7CC] flex items-center justify-between cursor-pointer group hover:bg-[#FCFAF6] hover:border-[#713B40] transition-all"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-14 bg-white shadow-sm flex-shrink-0 overflow-hidden">
                      <img src={book.coverImage} alt={book.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <span className="text-[10px] font-sans uppercase tracking-widest text-[#713B40] block">
                        {book.categories[0]}
                      </span>
                      <h4 className="font-serif text-lg font-medium text-[#20201E] group-hover:text-[#713B40]">
                        {book.title}
                      </h4>
                      <p className="font-sans text-xs text-[#77736D]">
                        {book.authorNames.join(', ')} · {book.categories.join(' · ')}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#77736D] group-hover:text-[#713B40] transform group-hover:translate-x-1 transition-transform" />
                </div>
              ))
            )}
          </div>
        )}

        {query.trim() === '' && (
          <div className="py-8 text-center text-xs font-sans text-[#77736D]">
            Escriba el nombre de un autor, título o categoría para buscar en el archivo editorial.
          </div>
        )}
      </div>
    </div>
  );
}
