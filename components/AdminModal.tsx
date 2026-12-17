'use client';
import React, { useState } from 'react';
import { Book, Author, getStoredBooks, saveStoredBooks, getStoredAuthors, ALL_CATEGORIES } from '@/lib/books';
import { X, Plus, Edit3, Trash2, Shield, CheckCircle2 } from 'lucide-react';

interface AdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDataChanged: () => void;
}

export default function AdminModal({ isOpen, onClose, onDataChanged }: AdminModalProps) {
  const [activeTab, setActiveTab] = useState<'books' | 'authors' | 'addBook'>('books');
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [editingBookId, setEditingBookId] = useState<string | null>(null);

  const books = getStoredBooks();
  const authors = getStoredAuthors();

  const [bookForm, setBookForm] = useState({
    title: '',
    subtitle: '',
    authorName: 'Ignacio Villanueva',
    category: 'Ensayo',
    description: '',
    longDescription: '',
    pages: 200,
    format: 'Rústica con solapas',
    price: 19.50,
    isbn: '978-84-94800-99-9',
    coverImage: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800&q=80',
    amazonUrl: 'https://www.amazon.es',
    isNew: true,
    featured: false
  });

  if (!isOpen) return null;

  const handleStartEdit = (book: Book) => {
    setEditingBookId(book.id);
    setBookForm({
      title: book.title,
      subtitle: book.subtitle || '',
      authorName: book.authorNames[0] || 'Ignacio Villanueva',
      category: book.categories[0] || 'Ensayo',
      description: book.description,
      longDescription: book.longDescription || book.description,
      pages: book.pages || 200,
      format: book.format || 'Rústica',
      price: book.price,
      isbn: book.isbn || '',
      coverImage: book.coverImage,
      amazonUrl: book.amazonUrl,
      isNew: !!book.isNew,
      featured: !!book.featured
    });
    setActiveTab('addBook');
  };

  const handleSaveBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookForm.title || !bookForm.description) return;

    const bookData: Book = {
      id: editingBookId || bookForm.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      slug: bookForm.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      title: bookForm.title,
      subtitle: bookForm.subtitle,
      authorIds: [bookForm.authorName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')],
      authorNames: [bookForm.authorName],
      categories: [bookForm.category],
      description: bookForm.description,
      longDescription: bookForm.longDescription || bookForm.description,
      pages: Number(bookForm.pages),
      format: bookForm.format,
      price: Number(bookForm.price),
      isbn: bookForm.isbn,
      coverImage: bookForm.coverImage,
      amazonUrl: bookForm.amazonUrl,
      isNew: bookForm.isNew,
      featured: bookForm.featured,
      publicationDate: '2026'
    };

    let updated: Book[];
    if (editingBookId) {
      updated = books.map(b => b.id === editingBookId ? bookData : b);
      setSuccessMsg('Libro actualizado correctamente.');
    } else {
      updated = [bookData, ...books];
      setSuccessMsg('Libro incorporado correctamente al catálogo.');
    }

    saveStoredBooks(updated);
    onDataChanged();
    setEditingBookId(null);
    setTimeout(() => setSuccessMsg(null), 3000);
    setActiveTab('books');
  };

  const handleDeleteBook = (id: string) => {
    if (confirm('¿Está seguro de eliminar esta publicación del catálogo?')) {
      const updated = books.filter(b => b.id !== id);
      saveStoredBooks(updated);
      onDataChanged();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#20201E]/70 backdrop-blur-sm animate-fadeIn overflow-y-auto">
      <div 
        className="bg-[#FCFAF6] border border-[#DED7CC] max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative p-6 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-[#DED7CC] mb-6">
          <div className="flex items-center space-x-3">
            <Shield className="w-6 h-6 text-[#713B40]" />
            <h3 className="font-serif text-2xl font-medium text-[#20201E]">
              Gestión Editorial — Panel de Administración
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#20201E] hover:text-[#713B40] transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {successMsg && (
          <div className="mb-6 p-4 bg-[#F5F1E9] border border-[#713B40] text-[#713B40] flex items-center space-x-2 text-sm font-sans">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Tabs */}
        <div className="flex space-x-3 mb-6 border-b border-[#DED7CC] pb-4">
          <button
            onClick={() => {
              setEditingBookId(null);
              setActiveTab('books');
            }}
            className={`px-4 py-2 text-xs font-sans uppercase tracking-wider transition-all border ${
              activeTab === 'books'
                ? 'bg-[#20201E] text-[#FCFAF6] border-[#20201E]'
                : 'bg-[#F5F1E9] text-[#20201E] border-[#DED7CC]'
            }`}
          >
            Catálogo ({books.length})
          </button>
          <button
            onClick={() => {
              setEditingBookId(null);
              setBookForm({
                title: '',
                subtitle: '',
                authorName: 'Ignacio Villanueva',
                category: 'Ensayo',
                description: '',
                longDescription: '',
                pages: 200,
                format: 'Rústica con solapas',
                price: 19.50,
                isbn: '978-84-94800-99-9',
                coverImage: '',
                amazonUrl: 'https://www.amazon.es',
                isNew: true,
                featured: false
              });
              setActiveTab('addBook');
            }}
            className={`px-4 py-2 text-xs font-sans uppercase tracking-wider transition-all border flex items-center space-x-1.5 ${
              activeTab === 'addBook'
                ? 'bg-[#20201E] text-[#FCFAF6] border-[#20201E]'
                : 'bg-[#F5F1E9] text-[#20201E] border-[#DED7CC]'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{editingBookId ? 'Editar Libro' : 'Añadir Nuevo Libro'}</span>
          </button>
          <button
            onClick={() => setActiveTab('authors')}
            className={`px-4 py-2 text-xs font-sans uppercase tracking-wider transition-all border ${
              activeTab === 'authors'
                ? 'bg-[#20201E] text-[#FCFAF6] border-[#20201E]'
                : 'bg-[#F5F1E9] text-[#20201E] border-[#DED7CC]'
            }`}
          >
            Autores ({authors.length})
          </button>
        </div>

        {activeTab === 'books' && (
          <div className="space-y-4">
            <p className="text-xs font-sans text-[#77736D] mb-4">
              Puede editar cualquier libro (incluyendo la URL de su portada exacta de papeldesobra.com) haciendo clic en el icono de edición.
            </p>
            <div className="divide-y divide-[#DED7CC] border border-[#DED7CC] bg-[#F5F1E9]">
              {books.map((book) => (
                <div key={book.id} className="p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center space-x-4 min-w-0">
                    <img src={book.coverImage} alt={book.title} className="w-10 h-14 object-cover flex-shrink-0 border border-[#DED7CC]" referrerPolicy="no-referrer" />
                    <div className="min-w-0">
                      <span className="text-[10px] font-sans uppercase tracking-widest text-[#713B40] block">
                        {book.categories.join(', ')} {book.isNew && '· [Novedad]'}
                      </span>
                      <h4 className="font-serif text-base font-medium text-[#20201E] truncate">
                        {book.title}
                      </h4>
                      <p className="font-sans text-xs text-[#77736D]">
                        {book.authorNames.join(', ')} · {book.price.toFixed(2)} €
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleStartEdit(book)}
                      className="p-2 text-[#77736D] hover:text-[#713B40] transition-colors"
                      title="Editar libro y portada"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteBook(book.id)}
                      className="p-2 text-[#77736D] hover:text-[#713B40] transition-colors"
                      title="Eliminar publicación"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'addBook' && (
          <form onSubmit={handleSaveBook} className="space-y-4 font-sans text-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#77736D] mb-1">Título</label>
                <input
                  type="text"
                  required
                  value={bookForm.title}
                  onChange={(e) => setBookForm({ ...bookForm, title: e.target.value })}
                  className="w-full p-2.5 bg-[#F5F1E9] border border-[#DED7CC] text-[#20201E]"
                  placeholder="Título del libro..."
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#77736D] mb-1">Subtítulo</label>
                <input
                  type="text"
                  value={bookForm.subtitle}
                  onChange={(e) => setBookForm({ ...bookForm, subtitle: e.target.value })}
                  className="w-full p-2.5 bg-[#F5F1E9] border border-[#DED7CC] text-[#20201E]"
                  placeholder="Subtítulo descriptivo..."
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#77736D] mb-1">Autor</label>
                <input
                  type="text"
                  required
                  value={bookForm.authorName}
                  onChange={(e) => setBookForm({ ...bookForm, authorName: e.target.value })}
                  className="w-full p-2.5 bg-[#F5F1E9] border border-[#DED7CC] text-[#20201E]"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#77736D] mb-1">Categoría</label>
                <select
                  value={bookForm.category}
                  onChange={(e) => setBookForm({ ...bookForm, category: e.target.value })}
                  className="w-full p-2.5 bg-[#F5F1E9] border border-[#DED7CC] text-[#20201E]"
                >
                  {ALL_CATEGORIES.filter(c => c !== 'Todos').map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#77736D] mb-1">Precio (€)</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={bookForm.price}
                  onChange={(e) => setBookForm({ ...bookForm, price: parseFloat(e.target.value) })}
                  className="w-full p-2.5 bg-[#F5F1E9] border border-[#DED7CC] text-[#20201E]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#77736D] mb-1">Descripción breve</label>
              <textarea
                rows={2}
                required
                value={bookForm.description}
                onChange={(e) => setBookForm({ ...bookForm, description: e.target.value })}
                className="w-full p-2.5 bg-[#F5F1E9] border border-[#DED7CC] text-[#20201E]"
                placeholder="Breve resumen..."
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[#77736D] mb-1">Descripción completa</label>
              <textarea
                rows={4}
                value={bookForm.longDescription}
                onChange={(e) => setBookForm({ ...bookForm, longDescription: e.target.value })}
                className="w-full p-2.5 bg-[#F5F1E9] border border-[#DED7CC] text-[#20201E]"
                placeholder="Sinopsis detallada..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#77736D] mb-1">URL Portada Exacta (Imagen)</label>
                <input
                  type="url"
                  required
                  value={bookForm.coverImage}
                  onChange={(e) => setBookForm({ ...bookForm, coverImage: e.target.value })}
                  className="w-full p-2.5 bg-[#F5F1E9] border border-[#DED7CC] text-[#20201E]"
                  placeholder="https://papeldesobra.com/... o URL de imagen"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#77736D] mb-1">Enlace de Compra (Amazon)</label>
                <input
                  type="url"
                  value={bookForm.amazonUrl}
                  onChange={(e) => setBookForm({ ...bookForm, amazonUrl: e.target.value })}
                  className="w-full p-2.5 bg-[#F5F1E9] border border-[#DED7CC] text-[#20201E]"
                />
              </div>
            </div>

            <div className="flex items-center space-x-6 pt-2">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={bookForm.isNew}
                  onChange={(e) => setBookForm({ ...bookForm, isNew: e.target.checked })}
                  className="rounded border-[#DED7CC]"
                />
                <span className="text-xs uppercase tracking-wider text-[#20201E]">Marcar como Novedad</span>
              </label>

              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={bookForm.featured}
                  onChange={(e) => setBookForm({ ...bookForm, featured: e.target.checked })}
                  className="rounded border-[#DED7CC]"
                />
                <span className="text-xs uppercase tracking-wider text-[#20201E]">Marcar como Destacado (Hero)</span>
              </label>
            </div>

            <div className="pt-4 border-t border-[#DED7CC] flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setActiveTab('books')}
                className="px-6 py-3 bg-[#F5F1E9] border border-[#DED7CC] text-[#20201E] font-sans text-xs uppercase tracking-wider hover:bg-[#DED7CC]/50 transition-colors"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-6 py-3 bg-[#20201E] text-[#FCFAF6] font-sans text-xs uppercase tracking-wider hover:bg-[#713B40] transition-colors"
              >
                {editingBookId ? 'Actualizar Libro' : 'Guardar y Publicar en Catálogo'}
              </button>
            </div>
          </form>
        )}

        {activeTab === 'authors' && (
          <div className="space-y-4">
            <p className="text-xs font-sans text-[#77736D] mb-4">
              Autores oficiales registrados en la editorial.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {authors.map((author) => (
                <div key={author.id} className="p-4 bg-[#F5F1E9] border border-[#DED7CC] space-y-2">
                  <img src={author.photo} alt={author.name} className="w-16 h-16 rounded-full object-cover border border-[#A38B68]" referrerPolicy="no-referrer" />
                  <h4 className="font-serif text-lg font-medium text-[#20201E]">{author.name}</h4>
                  <span className="text-[10px] font-sans uppercase tracking-widest text-[#713B40] block">{author.role}</span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
