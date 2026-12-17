'use client';
import React, { useState } from 'react';
import { Book, Author, getStoredBooks, getStoredAuthors, ALL_CATEGORIES } from '@/lib/books';
import { Search } from 'lucide-react';

interface CatalogSectionProps {
  onSelectBook: (bookId: string) => void;
  initialSearchQuery?: string;
  refreshKey?: number;
}

export default function CatalogSection({ onSelectBook, initialSearchQuery = '', refreshKey = 0 }: CatalogSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [selectedAuthor, setSelectedAuthor] = useState<string>('Todos');
  const [searchQuery, setSearchQuery] = useState<string>(initialSearchQuery);
  const [sortBy, setSortBy] = useState<'recent' | 'price-asc' | 'price-desc' | 'title'>('recent');

  const books = getStoredBooks();
  const authors = getStoredAuthors();

  const filteredBooks = books.filter((book) => {
    const matchesCategory = selectedCategory === 'Todos' || book.categories.includes(selectedCategory);
    const matchesAuthor = selectedAuthor === 'Todos' || book.authorIds.some(id => id === selectedAuthor) || book.authorNames.some(name => name.toLowerCase().includes(selectedAuthor.toLowerCase()));
    const matchesSearch =
      searchQuery === '' ||
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (book.subtitle && book.subtitle.toLowerCase().includes(searchQuery.toLowerCase())) ||
      book.authorNames.some(n => n.toLowerCase().includes(searchQuery.toLowerCase())) ||
      book.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesAuthor && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'title') return a.title.localeCompare(b.title);
    return 0;
  });

  return (
    <section id="catalogo" className="py-24 bg-[#FCFAF6] border-b border-[#DED7CC]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans text-xs uppercase tracking-[0.25em] text-[#713B40] block mb-2">
            Archivo Completo
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-[#20201E] mb-4">
            Catálogo Editorial
          </h2>
          <p className="font-sans text-base text-[#77736D]">
            Explore nuestra colección completa de ensayos, narrativa, historia y pensamiento contemporáneo.
          </p>
        </div>

        {/* Search and Filters Bar */}
        <div className="bg-[#F5F1E9] border border-[#DED7CC] p-6 mb-12 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            
            {/* Search Input */}
            <div className="md:col-span-4 relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#77736D]">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Buscar por título, autor o tema..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-[#FCFAF6] border border-[#DED7CC] text-[#20201E] placeholder-[#77736D] font-sans text-sm focus:outline-none focus:border-[#713B40]"
              />
            </div>

            {/* Author Filter */}
            <div className="md:col-span-3">
              <select
                value={selectedAuthor}
                onChange={(e) => setSelectedAuthor(e.target.value)}
                className="w-full py-3 px-4 bg-[#FCFAF6] border border-[#DED7CC] text-[#20201E] font-sans text-sm focus:outline-none focus:border-[#713B40] cursor-pointer"
              >
                <option value="Todos">Todos los Autores</option>
                {authors.map((author) => (
                  <option key={author.id} value={author.id}>
                    {author.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Order */}
            <div className="md:col-span-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full py-3 px-4 bg-[#FCFAF6] border border-[#DED7CC] text-[#20201E] font-sans text-sm focus:outline-none focus:border-[#713B40] cursor-pointer"
              >
                <option value="recent">Novedades recientes</option>
                <option value="price-asc">Precio: menor a mayor</option>
                <option value="price-desc">Precio: mayor a menor</option>
                <option value="title">Título (A-Z)</option>
              </select>
            </div>

            {/* Results Counter */}
            <div className="md:col-span-2 text-right hidden md:block">
              <span className="font-sans text-xs text-[#77736D] uppercase tracking-wider">
                {filteredBooks.length} {filteredBooks.length === 1 ? 'título' : 'títulos'}
              </span>
            </div>

          </div>

          {/* Categories Horizontal Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-6 mt-6 border-t border-[#DED7CC]">
            <span className="font-sans text-xs uppercase tracking-wider text-[#77736D] mr-2">
              Categorías:
            </span>
            {ALL_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 text-xs font-sans uppercase tracking-wider transition-all border ${
                    isActive
                      ? 'bg-[#713B40] text-[#FCFAF6] border-[#713B40] shadow-sm'
                      : 'bg-[#FCFAF6] text-[#20201E] border-[#DED7CC] hover:border-[#713B40]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Books Grid */}
        {filteredBooks.length === 0 ? (
          <div className="text-center py-20 bg-[#F5F1E9] border border-[#DED7CC]">
            <p className="font-serif text-2xl text-[#20201E] mb-2">No se encontraron títulos</p>
            <p className="font-sans text-sm text-[#77736D] mb-6">
              Pruebe ajustando los filtros de búsqueda o categoría.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('Todos');
                setSelectedAuthor('Todos');
                setSearchQuery('');
              }}
              className="px-6 py-2.5 bg-[#20201E] text-[#FCFAF6] text-xs font-sans uppercase tracking-wider hover:bg-[#713B40] transition-colors"
            >
              Restablecer filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredBooks.map((book) => (
              <div
                key={book.id}
                onClick={() => onSelectBook(book.id)}
                className="group bg-[#F5F1E9] border border-[#DED7CC] p-5 flex flex-col justify-between cursor-pointer hover:shadow-xl transition-all duration-300 relative"
              >
                <div>
                  <div className="aspect-[3/4] relative overflow-hidden bg-[#FCFAF6] mb-5 flex items-center justify-center p-2 border border-[#DED7CC]/40 shadow-sm">
                    <img
                      src={book.coverImage}
                      alt={book.title}
                      className="object-contain w-full h-full transform group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-2 left-2 bg-[#20201E]/80 text-[#FCFAF6] px-2.5 py-1 text-[9px] font-sans uppercase tracking-widest">
                      {book.categories[0]}
                    </div>
                  </div>

                  <h3 className="font-serif text-xl font-medium text-[#20201E] group-hover:text-[#713B40] transition-colors line-clamp-1">
                    {book.title}
                  </h3>

                  <p className="font-sans text-xs uppercase tracking-wider text-[#77736D] mt-0.5 mb-3">
                    {book.authorNames.join(', ')}
                  </p>

                  <p className="font-sans text-xs text-[#77736D] line-clamp-2 leading-relaxed">
                    {book.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-[#DED7CC] flex items-center justify-between">
                  <span className="font-serif text-lg font-medium text-[#20201E]">
                    {book.price.toFixed(2)} €
                  </span>
                  <span className="font-sans text-[11px] uppercase tracking-wider text-[#713B40] font-medium group-hover:underline">
                    Ver ficha &rarr;
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
