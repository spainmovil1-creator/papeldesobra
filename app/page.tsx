'use client';
import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import FeaturedBook from '@/components/FeaturedBook';
import Novedades from '@/components/Novedades';
import CatalogSection from '@/components/CatalogSection';
import EditorialPhilosophy from '@/components/EditorialPhilosophy';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import BookDetailModal from '@/components/BookDetailModal';
import SearchModal from '@/components/SearchModal';

export default function HomePage() {
  const [activeSection, setActiveSection] = useState('inicio');
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);
  const [searchModalOpen, setSearchModalOpen] = useState(false);

  const handleExploreCatalog = () => {
    setActiveSection('catalogo');
    const elem = document.getElementById('catalogo');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectAuthor = (authorId: string) => {
    setActiveSection('catalogo');
    const elem = document.getElementById('catalogo');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="min-h-screen bg-[#F5F1E9] text-[#20201E] font-sans selection:bg-[#713B40] selection:text-[#FCFAF6]">
      {/* Navigation Header */}
      <Navbar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onOpenSearch={() => setSearchModalOpen(true)}
      />

      {/* Hero Section */}
      <Hero
        onExploreCatalog={handleExploreCatalog}
        onSelectBook={(id) => setSelectedBookId(id)}
      />

      {/* Featured Book Section */}
      <FeaturedBook
        onSelectBook={(id) => setSelectedBookId(id)}
      />

      {/* Novedades Section */}
      <Novedades
        onSelectBook={(id) => setSelectedBookId(id)}
      />

      {/* Complete Catalog Section with filters & search */}
      <CatalogSection
        onSelectBook={(id) => setSelectedBookId(id)}
      />

      {/* La Editorial Section */}
      <EditorialPhilosophy />

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <Footer
        setActiveSection={setActiveSection}
      />

      {/* Book Detail Modal */}
      <BookDetailModal
        bookId={selectedBookId}
        onClose={() => setSelectedBookId(null)}
        onSelectAuthor={handleSelectAuthor}
      />

      {/* Search Modal */}
      <SearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        onSelectBook={(id) => setSelectedBookId(id)}
      />

    </main>
  );
}
