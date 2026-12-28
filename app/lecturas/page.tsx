import type { Metadata } from 'next';
import Link from 'next/link';
import { LECTURAS } from '@/lib/lecturas';

const SITE_URL = 'https://papeldesobra.com';

export const metadata: Metadata = {
  title: 'Lecturas | Papel de Sobra',
  description:
    'Capítulos inéditos y escenas nuevas de los libros de Papel de Sobra, para leer aquí mismo, sin registro.',
  alternates: { canonical: `${SITE_URL}/lecturas/` },
  openGraph: {
    title: 'Lecturas | Papel de Sobra',
    description:
      'Capítulos inéditos y escenas nuevas de los libros de Papel de Sobra, para leer aquí mismo, sin registro.',
    type: 'website',
    locale: 'es_ES',
    url: `${SITE_URL}/lecturas/`,
    siteName: 'Papel de Sobra',
    images: [{ url: '/images/logo-papel-de-sobra.jpeg', alt: 'Papel de Sobra — Libros para entender el presente' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lecturas | Papel de Sobra',
    description:
      'Capítulos inéditos y escenas nuevas de los libros de Papel de Sobra, para leer aquí mismo, sin registro.',
    images: ['/images/logo-papel-de-sobra.jpeg'],
  },
};

export default function LecturasPage() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <span className="text-xs uppercase tracking-[0.25em] text-[#713B40] block mb-2">
          Para leer aquí mismo
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-normal leading-tight mb-6">Lecturas</h1>
        <p className="text-base md:text-lg text-[#77736D] leading-relaxed mb-14 max-w-2xl">
          Capítulos inéditos y escenas nuevas de nuestros libros. Sin registro
          y sin descargar nada: entras, lees y, si te reconoces, ya sabes
          dónde sigue la historia.
        </p>
        <div className="space-y-8">
          {LECTURAS.map((lectura) => (
            <Link
              key={lectura.slug}
              href={`/lecturas/${lectura.slug}/`}
              className="group block bg-[#FCFAF6] border border-[#DED7CC] p-8 hover:shadow-xl transition-all duration-300"
            >
              <span className="text-xs uppercase tracking-widest text-[#713B40] block mb-3">
                {lectura.kicker}
              </span>
              <h2 className="font-serif text-3xl font-medium group-hover:text-[#713B40] transition-colors mb-3">
                {lectura.title}
              </h2>
              <p className="text-[#77736D] leading-relaxed mb-5">{lectura.description}</p>
              <span className="text-[11px] uppercase tracking-wider text-[#713B40] font-medium group-hover:underline">
                Leer ahora &rarr;
              </span>
            </Link>
          ))}
        </div>
        <p className="text-sm text-[#77736D] leading-relaxed mt-14">
          Próximamente: una escena de oficina de{' '}
          <em>Vete a freír espárragos</em> y el barrio de{' '}
          <em>Aquí ya no vive nadie</em>.
        </p>
      </div>
    </section>
  );
}
