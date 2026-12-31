import Link from 'next/link';

export default function ProximosLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-[#F5F1E9] text-[#20201E] font-sans">
      <header className="border-b border-[#DED7CC] bg-[#FCFAF6]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
          <Link href="/" className="font-serif text-2xl tracking-wide hover:text-[#713B40] transition-colors">
            Papel de Sobra
          </Link>
          <nav className="flex items-center gap-6 text-xs uppercase tracking-wider">
            <Link href="/lecturas/" className="hover:text-[#713B40] transition-colors">Lecturas</Link>
            <Link href="/proximos-lanzamientos/" className="text-[#713B40] font-medium">Próximos lanzamientos</Link>
            <Link href="/#catalogo" className="hover:text-[#713B40] transition-colors">Catálogo</Link>
            <Link href="/#editorial" className="hover:text-[#713B40] transition-colors">La editorial</Link>
            <Link href="/#contacto" className="hover:text-[#713B40] transition-colors">Contacto</Link>
          </nav>
        </div>
      </header>
      {children}
      <footer className="border-t border-[#DED7CC] bg-[#20201E] text-[#FCFAF6]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="font-serif text-xl">Papel de Sobra</p>
          <p className="text-sm text-[#DED7CC]">
            Libros para entender el presente.{' '}
            <Link href="/#catalogo" className="underline hover:text-white">Ver el catálogo completo</Link>
          </p>
        </div>
      </footer>
    </main>
  );
}
