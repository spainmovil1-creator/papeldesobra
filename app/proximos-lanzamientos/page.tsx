import type { Metadata } from 'next';
import Link from 'next/link';
import { PROXIMOS_LANZAMIENTOS } from '@/lib/proximos';
import { INITIAL_BOOKS } from '@/lib/books';
import { LECTURAS } from '@/lib/lecturas';
import ProximoCover from '@/components/ProximoCover';

const SITE_URL = 'https://papeldesobra.com';

export const metadata: Metadata = {
  title: 'Próximos lanzamientos | Papel de Sobra',
  description:
    'Los próximos libros de Papel de Sobra: títulos en preparación, fechas previstas y lista de espera para lectores anticipados.',
  alternates: { canonical: `${SITE_URL}/proximos-lanzamientos/` },
  openGraph: {
    title: 'Próximos lanzamientos | Papel de Sobra',
    description:
      'Los próximos libros de Papel de Sobra: títulos en preparación, fechas previstas y lista de espera para lectores anticipados.',
    type: 'website',
    locale: 'es_ES',
    url: `${SITE_URL}/proximos-lanzamientos/`,
    siteName: 'Papel de Sobra',
    images: [{ url: '/images/logo-papel-de-sobra.jpeg', alt: 'Papel de Sobra — Libros para entender el presente' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Próximos lanzamientos | Papel de Sobra',
    description:
      'Los próximos libros de Papel de Sobra: títulos en preparación, fechas previstas y lista de espera para lectores anticipados.',
    images: ['/images/logo-papel-de-sobra.jpeg'],
  },
};

// Escaparate: libros ya publicados, enlazados a su ficha.
const ESCAPARATE_SLUGS = [
  'no-me-he-vuelto-borde',
  'vete-a-freir-esparragos',
  'cartomancia-baraja-espanola',
  'no-eres-antisocial',
];

export default function ProximosLanzamientosPage() {
  const escaparate = ESCAPARATE_SLUGS.map((slug) =>
    INITIAL_BOOKS.find((book) => book.slug === slug),
  ).filter((book): book is NonNullable<typeof book> => Boolean(book));
  const lectura = LECTURAS[0];

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <span className="text-xs uppercase tracking-[0.25em] text-[#713B40] block mb-2">
          En preparación
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-normal leading-tight mb-6">
          Próximos lanzamientos
        </h1>
        <p className="text-base md:text-lg text-[#77736D] leading-relaxed mb-14 max-w-2xl">
          Estos libros todavía no están a la venta. Aquí puedes ver qué viene,
          cuándo está previsto y apuntarte a la lista de espera para enterarte
          el día que salgan.
        </p>

        <div className="space-y-8">
          {PROXIMOS_LANZAMIENTOS.map((libro) => (
            <article
              key={libro.slug}
              className="bg-[#FCFAF6] border border-[#DED7CC] p-8 md:p-10"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                <span className="text-xs uppercase tracking-widest text-[#713B40]">
                  {libro.category}
                </span>
                <span className="text-xs uppercase tracking-widest text-[#77736D]">
                  Previsto: {libro.plannedDate}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row gap-6 md:gap-8">
                {/* Portada real de public/images; si el JPG aun no esta
                    subido, ProximoCover muestra la tarjeta tipografica. */}
                <ProximoCover
                  src={libro.coverImage}
                  title={libro.title}
                  authorName={libro.authorName}
                />
                <div>
                  <h2 className="font-serif text-3xl md:text-4xl font-medium leading-tight mb-2">
                    {libro.title}
                  </h2>
                  {libro.subtitle && (
                    <p className="font-serif italic text-lg text-[#713B40] mb-3">
                      {libro.subtitle}
                    </p>
                  )}
                  <p className="text-sm uppercase tracking-wider text-[#77736D] mb-5">
                    {libro.authorName}
                  </p>
                  <p className="text-[#20201E]/85 leading-relaxed">{libro.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Lista de espera: todavia sin montar. Formulario desactivado a
            proposito; no recoge correos ni promete ninguna descarga. */}
        <div className="mt-16 bg-[#20201E] text-[#FCFAF6] p-8 md:p-10">
          <span className="text-xs uppercase tracking-[0.25em] text-[#DED7CC] block mb-2">
            Lista de espera
          </span>
          <h2 className="font-serif text-3xl font-medium mb-3">
            Sé de los primeros en leerlos
          </h2>
          <p className="text-[#DED7CC] leading-relaxed mb-6 max-w-2xl">
            Estamos preparando la lista de lectores anticipados: un aviso el
            día de cada lanzamiento y, en algunos títulos, la posibilidad de
            leerlo antes de que salga a la venta. Muy pronto podrás dejar
            aquí tu correo.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-xl">
            <input
              type="email"
              disabled
              placeholder="Tu correo electrónico (próximamente)"
              aria-label="Tu correo electrónico, lista de espera próximamente"
              className="flex-1 bg-[#FCFAF6]/10 border border-[#DED7CC]/40 px-4 py-3 text-[#FCFAF6] placeholder:text-[#DED7CC]/70 cursor-not-allowed"
            />
            <button
              type="button"
              disabled
              className="bg-[#713B40]/60 text-[#FCFAF6] px-6 py-3 text-sm uppercase tracking-wider cursor-not-allowed"
            >
              Próximamente
            </button>
          </div>
          <p className="text-xs text-[#DED7CC]/80 mt-4">
            La lista aún no está abierta: este formulario no recoge correos todavía.
          </p>
        </div>

        {/* Escaparate de libros ya publicados */}
        <div className="mt-20">
          <span className="text-xs uppercase tracking-[0.25em] text-[#713B40] block mb-2">
            Ya a la venta
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-normal leading-tight mb-8">
            Mientras tanto, en Papel de Sobra
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {escaparate.map((book) => (
              <Link
                key={book.slug}
                href={`/libros/${book.slug}/`}
                className="group block bg-[#FCFAF6] border border-[#DED7CC] p-6 hover:shadow-xl transition-all duration-300"
              >
                <span className="text-xs uppercase tracking-widest text-[#713B40] block mb-2">
                  {book.categories[0]}
                </span>
                <h3 className="font-serif text-2xl font-medium group-hover:text-[#713B40] transition-colors mb-2">
                  {book.title}
                </h3>
                <p className="text-sm text-[#77736D] mb-3">{book.authorNames.join(', ')}</p>
                <p className="text-[#77736D] leading-relaxed mb-4">{book.description}</p>
                <span className="text-[11px] uppercase tracking-wider text-[#713B40] font-medium group-hover:underline">
                  Ver ficha &rarr;
                </span>
              </Link>
            ))}
          </div>

          {lectura && (
            <Link
              href={`/lecturas/${lectura.slug}/`}
              className="group block mt-6 border border-[#713B40]/40 p-6 hover:shadow-xl transition-all duration-300"
            >
              <span className="text-xs uppercase tracking-widest text-[#713B40] block mb-2">
                Para leer aquí mismo
              </span>
              <h3 className="font-serif text-2xl font-medium group-hover:text-[#713B40] transition-colors mb-2">
                {lectura.title}
              </h3>
              <p className="text-[#77736D] leading-relaxed mb-4">{lectura.description}</p>
              <span className="text-[11px] uppercase tracking-wider text-[#713B40] font-medium group-hover:underline">
                Leer ahora &rarr;
              </span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
