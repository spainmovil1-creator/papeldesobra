import type { Metadata } from 'next';
import Link from 'next/link';
import { LECTURAS } from '@/lib/lecturas';

const SITE_URL = 'https://papeldesobra.com';
const lectura = LECTURAS.find((l) => l.slug === 'la-siguiente-frase')!;
const url = `${SITE_URL}/lecturas/${lectura.slug}/`;

export const metadata: Metadata = {
  title: `${lectura.title} — Escena inédita | Papel de Sobra`,
  description: lectura.description,
  alternates: { canonical: url },
  openGraph: {
    title: `${lectura.title} — Escena inédita | Papel de Sobra`,
    description: lectura.description,
    type: 'article',
    locale: 'es_ES',
    url,
    siteName: 'Papel de Sobra',
    images: [{ url: '/images/logo-papel-de-sobra.jpeg', alt: 'Papel de Sobra — Libros para entender el presente' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${lectura.title} — Escena inédita | Papel de Sobra`,
    description: lectura.description,
    images: ['/images/logo-papel-de-sobra.jpeg'],
  },
};

const PARRAFOS: string[] = [
  "No eres antisocial. Se te acaba la batería, que es otra cosa. La prueba no está en si te gusta la gente: está en lo que te pasa en el minuto cuarenta de un evento, cuando ya has sonreído lo que tenías que sonreír y la cabeza empieza a buscar la puerta como quien busca una salida de emergencia.",
  "Ayer estaba en uno de esos eventos. Copa en la mano, grupos cerrados en círculo, esa música de fondo que no deja oír ni lo que piensas. Había ido con un propósito modesto: hablar con dos personas y marcharme sin sentir que había fracasado. A la media hora llevaba una conversación de ascensor y las ganas justas para fingir que miraba el móvil.",
  "Entonces un desconocido, de esos que flotan entre grupos sin esfuerzo aparente, se giró hacia mí y me preguntó lo de siempre: «¿Y tú a qué te dedicas?». Tenía la respuesta. La tengo desde hace años, pulida y breve: trabajo en operaciones, coordino proyectos, ese tipo de frase que no dice nada y lo cierra todo. Lo que no tenía era la siguiente frase. Y ahí, justo ahí, es donde mueren casi todas mis conversaciones: no en la respuesta, en el silencio de después.",
  "Esa noche hice una cosa distinta. En vez de soltar mi cargo como quien deja una tarjeta sobre la mesa, dije esto: «Trabajo en operaciones. Llevo meses intentando que un proceso que tarda tres días tarde uno, y de momento gana el proceso. ¿Tú vienes por trabajo o te han arrastrado como a mí?».",
  "Fíjate en lo que hace esa frase, porque no tiene nada de magia. Primero, responde a lo que me han preguntado, sin rodeos. Después añade una sola cosa concreta y un poco incómoda: un problema real, con su pequeña derrota incluida. Y por último devuelve la pelota con una pregunta que se puede contestar sin pensar demasiado, porque ofrece dos salidas y una de ellas es una broma compartida. La conversación se hizo sola a partir de ahí: él también tenía un proceso que le ganaba, y en dos minutos estábamos comparando derrotas como dos personas normales.",
  "La fórmula que puedes llevarte mañana mismo es esta: cargo, problema concreto y pregunta con dos salidas. No «trabajo en marketing», a secas, que es una puerta cerrada. Mejor: «Trabajo en marketing. Estamos intentando que la gente abra un correo sin sobornarla, y de momento gana el soborno. ¿Tú a qué vienes, a aprender o a que te vean?». Suena a ti, no a un folleto, y le da al otro algo a lo que agarrarse. La gente no recuerda los cargos; recuerda el problema que le hizo reír porque también era el suyo.",
  "Con un jefe, la misma estructura cambia de tono. Nada de broma sobre que te han arrastrado. Ahí la frase que funciona es: «Estoy en operaciones. Ahora mismo mi frente es acortar un proceso de tres días a uno; si en su equipo han resuelto algo parecido, me encantaría saber cómo». Respondes, muestras un frente de trabajo concreto y pides algo específico sin adular. Un jefe no necesita que le entretengas: necesita ubicarte en su mapa, y un problema concreto te ubica mejor que diez adjetivos.",
  "Y con quien acapara, el que convierte cada grupo en su monólogo, la siguiente frase sirve para salir sin huir. Cuando respire, que respira, sueltas: «Me ha encantado lo del presupuesto, de verdad. Voy a por agua y a saludar a una persona que me espera; si luego sigues por aquí, te busco». Nombras algo que ha dicho, anuncias un destino y dejas una puerta entreabierta que casi nunca tendrás que cruzar. No es una excusa: es un cierre con educación, que es lo que tu batería necesita para no gastarse en resentimiento.",
  "Me marché del evento a mi hora, habiendo hablado con tres personas y sin esa resaca social de los días siguientes. No porque me hubiera vuelto extrovertida de repente, sino porque por una vez no tuve que improvisar la frase que más cuesta: la siguiente.",
  "Eso sí, una frase suelta no sostiene una vida social entera. Lo que hice ayer tiene detrás un método de siete letras, PREPARA, que ordena lo que pasa antes de salir de casa, durante el evento y en las cuarenta y ocho horas siguientes, y un plan de veintiún días para que deje de depender de la suerte. Esa parte no cabe en una escena. Vive en el libro, con los cien guiones literales para las situaciones que se repiten: la puerta de entrada, la pausa del café, el reencuentro, el cierre elegante y el seguimiento sin parecer pesada.",
];

export default function LecturaPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: lectura.title,
    description: lectura.description,
    inLanguage: 'es',
    url,
    author: { '@type': 'Person', name: lectura.authorName },
    publisher: { '@type': 'Organization', name: 'Papel de Sobra', url: SITE_URL },
    isPartOf: {
      '@type': 'Book',
      name: lectura.bookTitle,
      url: `${SITE_URL}/libros/${lectura.bookSlug}/`,
      sameAs: [lectura.amazonUrl],
    },
  };

  return (
    <section className="py-16 md:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="max-w-3xl mx-auto px-6">
        <Link href="/lecturas/" className="text-xs uppercase tracking-wider text-[#713B40] hover:underline">
          &larr; Todas las lecturas
        </Link>
        <span className="text-xs uppercase tracking-[0.25em] text-[#713B40] block mt-10 mb-3">
          Escena inédita
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-normal leading-tight mb-14">
          La siguiente frase
        </h1>
        <div className="space-y-6 text-lg leading-[1.85] text-[#20201E]">
          {PARRAFOS.map((parrafo, i) => (
            <p key={i}>{parrafo}</p>
          ))}
        </div>

        <hr className="border-[#DED7CC] my-14" />

        <div className="bg-[#FCFAF6] border border-[#DED7CC] p-8 space-y-5">
          <p className="text-base md:text-lg leading-relaxed text-[#20201E]">
            Esta escena es inédita, pero el método que la sostiene ocupa un libro entero: networking para introvertidos, cien guiones literales y un plan de veintiún días sin fingir extroversión. <em>No eres antisocial: se te acaba la batería</em>, de Ignacio Villanueva.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href={lectura.amazonUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-8 py-4 bg-[#20201E] text-[#FCFAF6] text-sm font-medium tracking-wider uppercase hover:bg-[#713B40] transition-colors"
            >
              Disponible en Amazon
            </a>
            <Link
              href={`/libros/${lectura.bookSlug}/`}
              className="inline-flex items-center justify-center px-8 py-4 border border-[#20201E] text-sm font-medium tracking-wider uppercase hover:bg-[#20201E] hover:text-[#FCFAF6] transition-colors"
            >
              Ver la ficha del libro
            </Link>
          </div>
          <p className="text-sm text-[#77736D] leading-relaxed">
            Y si te has reconocido, sigue leyendo: <Link href="/lecturas/la-tercera-carta/" className="underline hover:text-[#713B40]">la tirada de tres cartas de <em>Cartomancia con la Baraja Española</em></Link> y <Link href="/lecturas/el-domingo-que-me-sente-a-la-mesa/" className="underline hover:text-[#713B40]">el capítulo inédito de <em>No me he vuelto borde</em></Link> también están en papeldesobra.com.
          </p>
        </div>
      </article>
    </section>
  );
}
