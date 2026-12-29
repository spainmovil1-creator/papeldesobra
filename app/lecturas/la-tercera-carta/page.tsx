import type { Metadata } from 'next';
import Link from 'next/link';
import { LECTURAS } from '@/lib/lecturas';

const SITE_URL = 'https://papeldesobra.com';
const lectura = LECTURAS.find((l) => l.slug === 'la-tercera-carta')!;
const url = `${SITE_URL}/lecturas/${lectura.slug}/`;

export const metadata: Metadata = {
  title: `${lectura.title} — Tirada inédita | Papel de Sobra`,
  description: lectura.description,
  alternates: { canonical: url },
  openGraph: {
    title: `${lectura.title} — Tirada inédita | Papel de Sobra`,
    description: lectura.description,
    type: 'article',
    locale: 'es_ES',
    url,
    siteName: 'Papel de Sobra',
    images: [{ url: '/images/logo-papel-de-sobra.jpeg', alt: 'Papel de Sobra — Libros para entender el presente' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${lectura.title} — Tirada inédita | Papel de Sobra`,
    description: lectura.description,
    images: ['/images/logo-papel-de-sobra.jpeg'],
  },
};

const PARRAFOS: string[] = [
  "Tu horóscopo no sabe nada de ti. Sabe tu signo, que es lo mismo que saber tu talla de zapato: un dato cierto que no explica casi nada. La baraja del cajón de tu abuela, en cambio, espera a que le hagas una pregunta concreta. Y cuando la pregunta es concreta, tres cartas bastan para ver de dónde viene un asunto, dónde está hoy y hacia dónde se inclina.",
  "Anoche eché las cartas por una pregunta de trabajo, de esas que no te dejan dormir: ¿acepto el puesto que me ofrecen o me quedo donde estoy? Nada de preguntas abiertas al universo. Una pregunta con nombre, con sueldo y con fecha. Barajé concentrándome en eso, corté el mazo y saqué tres cartas seguidas, en línea, de izquierda a derecha.",
  "Antes de girar ninguna, hice lo que hay que hacer siempre: decidir qué significa cada puesto. La primera carta, el pasado reciente, la raíz del asunto. La segunda, el presente, el núcleo activo. La tercera, el futuro próximo, la tendencia natural si nada cambia. Cambiar el significado de las posiciones después de ver las cartas es la manera más rápida de engañarse con elegancia.",
  "Giré la primera. As de Oros, el águila imperial sobre la moneda. Es la semilla del dinero y la carta más tangible del mazo: una oportunidad económica real, un ingreso que entra o está a punto de entrar, el sí en asuntos materiales cuando el contexto acompaña. Como pasado, me decía algo que ya sabía y no me atrevía a decir en voz alta: la oferta no es humo. Hay una semilla de verdad sobre la mesa, y viene por vías sólidas, no por puro azar.",
  "Giré la segunda. Siete de Copas. Y aquí la tirada se puso interesante, porque el Siete de Copas es una de las cartas más ilusionantes del mazo y, a la vez, una de las más tramposas: ilusión, deseo y espejismo. En trabajo habla de ideas brillantes que todavía están en el aire y de promesas que hay que contrastar antes de creérselas. Como presente, era un espejo incómodo: yo ya me había imaginado el despacho, el equipo, la vida nueva. Lo que no había hecho era bajar el sueño a un papel y comprobar qué parte de lo prometido estaba escrita y qué parte me la había inventado yo a las tres de la mañana.",
  "Quedaba la tercera. La mano se me detuvo encima, como se detiene siempre cuando las dos primeras han hablado claro y temes que la última lo estropee todo. La giré. Tres de Espadas.",
  "El Tres de Espadas es la palabra que crece: discusión, chismes y mala lengua. En el trabajo, ambiente enrarecido, cotilleos y correos mal interpretados. No era la carta que yo esperaba. Yo esperaba un Bastos de movimiento o un Oros de confirmación, algo que me dijera «adelante» sin matices. En su lugar, la baraja me enseñó el precio de entrada: si acepto, el primer mes no lo va a marcar el trabajo, lo van a marcar las palabras. Lo que se diga de mí en los pasillos, lo que yo suelte sin pensar en una reunión, el correo escrito con prisa que alguien reenvía. Con el Tres de Espadas, quien sabe callar un día gana el mes entero.",
  "Ahora viene la parte que separa leer de echar: conectar las parejas vecinas. Del As de Oros al Siete de Copas hay un salto claro: una oportunidad real que mi cabeza ya ha convertido en fantasía. Del Siete de Copas al Tres de Espadas, otro: la fantasía, si no la contrasto, se paga en palabras. La tirada entera, resumida en una sola frase, decía esto: la oferta es de verdad, pero no firmes el espejismo; pide por escrito lo que te han prometido de palabra y entra en ese sitio midiendo cada frase durante las primeras semanas.",
  "Eso hice esta mañana. No acepté ni rechacé: pedí las condiciones por escrito. Sueldo, funciones, horario y fecha de revisión. Si lo que hay en el papel se parece a lo que me vendieron, la semilla del As de Oros tiene tierra. Si el papel dice otra cosa, el Siete de Copas me habrá avisado a tiempo y el Tres de Espadas se quedará sin trabajo.",
  "Esta tirada puedes hacerla esta misma noche, con la baraja de tu casa. Escribe tu pregunta en un cuaderno, en una sola frase y con un horizonte cercano, de dos semanas a tres meses. Decide los puestos antes de barajar: pasado, presente y futuro próximo. Saca tres cartas en línea. Mira primero el conjunto: si se repite un palo, el asunto está concentrado en un solo terreno; si hay figuras, hay personas moviendo la historia. Lee después cada carta en su puesto, conecta las parejas vecinas y cierra con una sola frase que responda a tu pregunta y proponga un paso concreto. Y no repitas la tirada si no te gusta lo que sale: barajar hasta que aparezca la carta que quieres no es leer, es entrenar la ansiedad.",
  "Una última cosa. Esta misma combinación, As de Oros, Siete de Copas y Tres de Espadas, se lee de otra manera cuando la pregunta no es de trabajo sino de amor. La semilla, el espejismo y la palabra que crece cambian de peso, y la segunda lectura no es la que imaginas. Esa está en el libro, con las demás combinaciones, carta a carta.",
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
          Tirada inédita
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-normal leading-tight mb-14">
          La tercera carta
        </h1>
        <div className="space-y-6 text-lg leading-[1.85] text-[#20201E]">
          {PARRAFOS.map((parrafo, i) => (
            <p key={i}>{parrafo}</p>
          ))}
        </div>

        <hr className="border-[#DED7CC] my-14" />

        <div className="bg-[#FCFAF6] border border-[#DED7CC] p-8 space-y-5">
          <p className="text-base md:text-lg leading-relaxed text-[#20201E]">
            Esta tirada es inédita, pero el método que la sostiene ocupa un libro entero: las 48 cartas explicadas una a una, cerca de 200 combinaciones y 15 tiradas paso a paso para aprender desde cero, sin memorizar a ciegas. <em>Cartomancia con la Baraja Española</em>, de Teresa S. Usera.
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
            Y si te has reconocido, sigue leyendo: <Link href="/lecturas/la-ronda-de-las-once/" className="underline hover:text-[#713B40]">la escena de Curro y las llaves de <em>Aquí ya no vive nadie</em></Link> y <Link href="/lecturas/el-domingo-que-me-sente-a-la-mesa/" className="underline hover:text-[#713B40]">el capítulo inédito de <em>No me he vuelto borde</em></Link> también están en papeldesobra.com.
          </p>
        </div>
      </article>
    </section>
  );
}
