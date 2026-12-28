import type { Metadata } from 'next';
import Link from 'next/link';
import { LECTURAS } from '@/lib/lecturas';

const SITE_URL = 'https://papeldesobra.com';
const lectura = LECTURAS.find((l) => l.slug === 'el-acta-que-no-firme')!;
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
  "Martes, 10:04. Sala de reuniones con la luz blanca de los interrogatorios y el aire acondicionado puesto en modo nevera de pescadería, que es como se sabe que la empresa se preocupa por ti: te congela para que no te duermas mientras te roban el tiempo.",
  "Somos nueve. Mi jefe preside, como siempre, con esa sonrisa de quien ya ha decidido y solo ha venido a que los demás hagan de testigos con nómina. En la pantalla, una presentación de cuarenta diapositivas para anunciar una decisión que cabe en una frase: se adelanta la entrega tres semanas, sin más gente, sin más presupuesto y, esto no lo dice la diapositiva, sin que nadie pregunte quién va a pagar esas tres semanas con su vida.",
  "Porque aquí está la radiografía de la estafa, y conviene mirarla bien: tu jefe no convoca una reunión para decidir. Convoca una reunión para que la decisión, que ya tomó él solo en su despacho, salga de la sala con nueve firmas debajo. Si sale bien, la idea era suya. Si sale mal, el acta dirá que «el equipo lo validó». Tu firma no es un trámite. Tu firma es el seguro que él se hace contra su propio desastre, y la prima la pagas tú.",
  "Termina la presentación. Silencio de acuario. Y entonces desliza el acta impresa por la mesa, despacio, como quien pasa una carta marcada, hasta dejarla justo delante de mí. Al final de la página, la línea de firma. Mi nombre ya viene impreso debajo, que es un detalle precioso: tu nombre lo ponen ellos, tu firma la pones tú.",
  "«¿Alguna objeción?», pregunta. Delante de ocho personas. Con ese tono cálido de sobremesa que significa: el primero que hable, queda señalado.",
  "Hace unos meses, yo habría hecho lo de siempre. Habría sonreído, habría dicho «por mí, perfecto» y habría firmado, y esa noche, a las dos de la madrugada, habría ensayado en el techo de mi dormitorio la respuesta brillante que no di. Todos tenemos ese techo. Todos hemos ganado discusiones preciosas mirándolo.",
  "Pero algo cambió hace unas semanas. No voy a contar todavía qué. Digamos que en el cajón de mi mesa, debajo de los cables que nadie sabe de qué son, hay una libreta de tapas negras que nadie en esta oficina conoce. En la primera página hay tres palabras subrayadas, y solo una de las tres soy yo. Desde que lo sé, las reuniones se ven distintas: ya no escucho lo que dicen, escucho lo que me están pidiendo que firme.",
  "Así que cojo el bolígrafo. Lo dejo otra vez sobre la mesa, alineado con el borde, con calma. Y sonrío, porque la primera regla es no atacar la metáfora: se sonríe a la metáfora y se le pasa la calculadora por debajo.",
  "«Por mí, ningún problema con la fecha», digo. «Solo te pediría que en el acta quede tal como lo has planteado tú: entrega adelantada tres semanas, con los recursos actuales, por decisión de Dirección de área. Lo firmamos todos y así nadie se confunde luego con quién decidió qué.»",
  "Silencio. Pero este silencio es de otra especie. Es el silencio de un hombre que acaba de oír su propia decisión leída en voz alta, con su nombre al lado, delante de ocho testigos. Porque una cosa es decidir en un despacho y otra muy distinta es firmar la decisión en una sala. Lo primero es liderazgo. Lo segundo, al parecer, es un marrón.",
  "Mi jefe carraspea. Mira el acta como si el acta le hubiera traicionado. «Bueno…», dice, «quizá conviene revisar los plazos con calma antes de cerrarlo. Lo dejamos para el jueves.»",
  "El jueves. Tres semanas de adelanto han durado exactamente lo que ha tardado su nombre en aparecer junto a la decisión. La reunión se levanta en cuatro minutos, que es el récord histórico de la planta. Salgo a mi hora de comer, como una persona, y en el pasillo me alcanza Marta, la de Administración, que lleva once años firmando actas sin leerlas:",
  "«Oye. ¿Qué te ha pasado? Tú antes firmabas y callabas.»",
  "Pienso en la libreta de tapas negras. En las tres palabras subrayadas. En que todavía no sé si el truco funciona siempre, o solo los martes.",
  "«Nada», contesto. «Que he empezado a leer antes de firmar.»",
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
          El acta que no firmé
        </h1>
        <div className="space-y-6 text-lg leading-[1.85] text-[#20201E]">
          {PARRAFOS.map((parrafo, i) => (
            <p key={i}>{parrafo}</p>
          ))}
        </div>

        <hr className="border-[#DED7CC] my-14" />

        <div className="bg-[#FCFAF6] border border-[#DED7CC] p-8 space-y-5">
          <p className="text-base md:text-lg leading-relaxed text-[#20201E]">
            Esta escena es inédita, pero la libreta existe: es un manual entero de defensa personal corporativa, con el test para saber cuál de las tres palabras eres y el guion exacto para cada emboscada de tu jornada. <em>Vete a freír espárragos (con copia a Dirección)</em>, de José M. Mestres.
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
            Y si te has reconocido, sigue leyendo: <Link href="/lecturas/el-domingo-que-me-sente-a-la-mesa/" className="underline hover:text-[#713B40]">el capítulo inédito de <em>No me he vuelto borde</em></Link> y <Link href="/lecturas/la-ronda-de-las-once/" className="underline hover:text-[#713B40]">el barrio de <em>Aquí ya no vive nadie</em></Link> también están en papeldesobra.com.
          </p>
        </div>
      </article>
    </section>
  );
}
