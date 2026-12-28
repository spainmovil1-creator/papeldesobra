import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { INITIAL_BOOKS } from '@/lib/books';
import { LECTURAS } from '@/lib/lecturas';

const SITE_URL = 'https://papeldesobra.com';

export function generateStaticParams() {
  return INITIAL_BOOKS.map((book) => ({ slug: book.slug }));
}

function getBook(slug: string) {
  return INITIAL_BOOKS.find((book) => book.slug === slug);
}

function metaDescription(text: string): string {
  if (text.length <= 160) return text;
  const cut = text.slice(0, 157);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) return {};
  const title = `${book.title}, de ${book.authorNames.join(', ')} | Papel de Sobra`;
  const description = metaDescription(book.subtitle || book.description);
  const url = `${SITE_URL}/libros/${book.slug}/`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      type: 'book',
      locale: 'es_ES',
      url,
      siteName: 'Papel de Sobra',
      images: [{ url: `${SITE_URL}${book.coverImage}`, alt: `Portada de ${book.title}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${SITE_URL}${book.coverImage}`],
    },
  };
}

export default async function BookPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) notFound();

  const url = `${SITE_URL}/libros/${book.slug}/`;
  const lectura = LECTURAS.find((l) => l.bookSlug === book.slug);
  const related = INITIAL_BOOKS.filter(
    (other) =>
      other.slug !== book.slug &&
      (other.authorIds.some((id) => book.authorIds.includes(id)) ||
        other.categories.some((cat) => book.categories.includes(cat))),
  ).slice(0, 3);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Book',
    name: book.title,
    ...(book.subtitle ? { alternativeHeadline: book.subtitle } : {}),
    author: book.authorNames.map((name) => ({ '@type': 'Person', name })),
    description: book.longDescription || book.description,
    image: `${SITE_URL}${book.coverImage}`,
    url,
    genre: book.categories,
    inLanguage: 'es',
    ...(book.pages ? { numberOfPages: book.pages } : {}),
    publisher: { '@type': 'Organization', name: 'Papel de Sobra', url: SITE_URL },
    sameAs: [book.amazonUrl],
  };

  return (
    <main className="min-h-screen bg-[#F5F1E9] text-[#20201E] font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className="border-b border-[#DED7CC] bg-[#FCFAF6]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
          <Link href="/" className="font-serif text-2xl tracking-wide hover:text-[#713B40] transition-colors">
            Papel de Sobra
          </Link>
          <nav className="flex items-center gap-6 text-xs uppercase tracking-wider">
            <Link href="/lecturas/" className="hover:text-[#713B40] transition-colors">Lecturas</Link>
            <Link href="/#catalogo" className="hover:text-[#713B40] transition-colors">Catálogo</Link>
            <Link href="/#editorial" className="hover:text-[#713B40] transition-colors">La editorial</Link>
            <Link href="/#contacto" className="hover:text-[#713B40] transition-colors">Contacto</Link>
          </nav>
        </div>
      </header>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <Link href="/#catalogo" className="text-xs uppercase tracking-wider text-[#713B40] hover:underline">
            &larr; Volver al catálogo
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mt-10">
            <div className="lg:col-span-5 flex justify-center lg:justify-start">
              <div className="bg-[#FCFAF6] p-6 shadow-2xl border border-[#DED7CC] w-full max-w-md h-fit">
                <div className="aspect-[3/4] relative overflow-hidden bg-white flex items-center justify-center p-2 border border-[#DED7CC]/40">
                  <img
                    src={book.coverImage}
                    alt={`Portada de ${book.title}`}
                    className="object-contain w-full h-full"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="inline-block px-3 py-1 bg-[#FCFAF6] border border-[#DED7CC] text-[#713B40] text-xs uppercase tracking-widest">
                {book.categories.join(', ')}
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl font-normal leading-tight">
                {book.title}
              </h1>

              {book.subtitle && (
                <p className="font-serif italic text-xl md:text-2xl text-[#713B40]">
                  {book.subtitle}
                </p>
              )}

              <p className="text-sm text-[#77736D] py-2 border-y border-[#DED7CC]/60">
                <span className="font-semibold text-[#20201E]">Autor: {book.authorNames.join(', ')}</span>
                {book.pages && <span> · {book.pages} páginas</span>}
              </p>

              <p className="text-base md:text-lg text-[#77736D] leading-relaxed">
                {book.longDescription || book.description}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 pb-2 text-xs">
                <div className="bg-[#FCFAF6] p-3 border border-[#DED7CC]">
                  <span className="block text-[#77736D] uppercase tracking-wider mb-1">Formato</span>
                  <span className="font-medium">{book.format || 'ebook y tapa blanda'}</span>
                </div>
                <div className="bg-[#FCFAF6] p-3 border border-[#DED7CC]">
                  <span className="block text-[#77736D] uppercase tracking-wider mb-1">Dimensiones</span>
                  <span className="font-medium">15,24 x 22,86 cm</span>
                </div>
                {book.pages && (
                  <div className="bg-[#FCFAF6] p-3 border border-[#DED7CC] col-span-2 sm:col-span-1">
                    <span className="block text-[#77736D] uppercase tracking-wider mb-1">Páginas</span>
                    <span className="font-medium">{book.pages}</span>
                  </div>
                )}
              </div>

              <div className="pt-4">
                <a
                  href={book.amazonUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 bg-[#20201E] text-[#FCFAF6] text-sm font-medium tracking-wider uppercase hover:bg-[#713B40] transition-colors"
                >
                  Comprar en Amazon
                </a>
              </div>

              {lectura && (
                <div className="bg-[#FCFAF6] border border-[#DED7CC] p-6 mt-2">
                  <span className="text-xs uppercase tracking-widest text-[#713B40] block mb-2">
                    {lectura.kicker}
                  </span>
                  <p className="font-serif text-2xl mb-2">{lectura.title}</p>
                  <p className="text-sm text-[#77736D] leading-relaxed mb-4">
                    Una escena nueva, completa, para leer aquí mismo antes de decidir nada.
                  </p>
                  <Link
                    href={`/lecturas/${lectura.slug}/`}
                    className="text-[11px] uppercase tracking-wider text-[#713B40] font-medium hover:underline"
                  >
                    Leer ahora &rarr;
                  </Link>
                </div>
              )}
            </div>
          </div>

          {related.length > 0 && (
            <div className="mt-24">
              <span className="text-xs uppercase tracking-[0.25em] text-[#713B40] block mb-2">
                Seguir explorando
              </span>
              <h2 className="font-serif text-3xl md:text-4xl mb-10">También en Papel de Sobra</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {related.map((other) => (
                  <Link
                    key={other.id}
                    href={`/libros/${other.slug}/`}
                    className="group bg-[#FCFAF6] border border-[#DED7CC] p-5 flex flex-col justify-between hover:shadow-xl transition-all duration-300"
                  >
                    <div>
                      <div className="aspect-[3/4] relative overflow-hidden bg-white mb-5 flex items-center justify-center p-2 border border-[#DED7CC]/40">
                        <img
                          src={other.coverImage}
                          alt={`Portada de ${other.title}`}
                          className="object-contain w-full h-full transform group-hover:scale-105 transition-transform duration-700"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <h3 className="font-serif text-xl font-medium group-hover:text-[#713B40] transition-colors">
                        {other.title}
                      </h3>
                      <p className="text-xs uppercase tracking-wider text-[#77736D] mt-0.5 mb-3">
                        {other.authorNames.join(', ')}
                      </p>
                      <p className="text-xs text-[#77736D] leading-relaxed">{other.description}</p>
                    </div>
                    <span className="pt-4 mt-4 border-t border-[#DED7CC] text-[11px] uppercase tracking-wider text-[#713B40] font-medium group-hover:underline">
                      Ver ficha &rarr;
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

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
