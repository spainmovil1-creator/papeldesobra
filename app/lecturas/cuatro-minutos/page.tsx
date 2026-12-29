import type { Metadata } from 'next';
import Link from 'next/link';
import { LECTURAS } from '@/lib/lecturas';

const SITE_URL = 'https://papeldesobra.com';
const lectura = LECTURAS.find((l) => l.slug === 'cuatro-minutos')!;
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
  "Te dijeron que estudiar era suficiente. Te mintieron. Yo me lo creí entero: la carrera, el máster que pagué a plazos, las prácticas sin cobrar «para coger experiencia», el inglés certificado y el currículum rehecho cuarenta veces, cada vez con una plantilla más limpia, como si el problema fuera la tipografía.",
  "Mi primera entrevista de verdad duró cuatro minutos. Lo sé porque miré el reloj de la sala de espera al entrar y volví a mirarlo al salir, y entre una mirada y otra no cabía ni un café. Éramos seis en las sillas de plástico, seis carpetas sobre seis pares de rodillas, seis personas ensayando en silencio la respuesta a «háblame de ti». Nadie llegó a usarla.",
  "Me llamaron por mi nombre de pila, mal pronunciado. La sala era un despacho sin ventana con una mesa, dos sillas y un hombre que no se levantó. No me preguntó qué sabía hacer. No me preguntó por el máster, ni por las prácticas, ni por qué quería aquel puesto. Antes de que me sentara del todo, con la carpeta todavía en la mano, me dijo el sueldo. Un sueldo que no pagaba ni el alquiler de una habitación en mi propia ciudad. Y me preguntó si lo aceptaba.",
  "Fíjate en el orden, porque el orden es el mensaje. Primero el precio, después, si acaso, la persona. No estaban buscando a alguien que hiciera bien un trabajo: estaban comprobando cuánto de barato salía llenar una silla. Si yo decía que sí en el minuto uno, el resto de la entrevista sobraba. Y si decía que no, también sobraba, porque detrás de mí había cinco carpetas más esperando en las sillas de plástico.",
  "Contesté una cosa. Una sola. Dije: «Si el sueldo es innegociable antes de saber qué sé hacer, entonces no me estáis contratando a mí: estáis alquilando a cualquiera. Y yo no he estudiado seis años para ser cualquiera. Gracias por vuestro tiempo».",
  "No me contrataron. La puerta se cerró detrás de mí con un clic muy suave, de esos que no hacen ruido y lo dicen todo. En el pasillo me temblaban las manos. En el autobús de vuelta lloré un poco, de rabia y de vergüenza, porque una parte de mí pensaba que acababa de tirar mi única oportunidad por orgullo, y que el orgullo no paga el alquiler.",
  "Tardé meses en entender que fue la mejor decisión de mi vida. No porque aquel sueldo fuera bajo, que lo era, sino por lo que habría firmado sin darme cuenta: la idea de que mi valor se decide antes de que yo abra la boca. Quien acepta eso en la primera entrevista lo acepta en la segunda, en la renovación, en las horas que no se pagan y en el «ya hablaremos de tu subida» que nunca llega. El primer sí barato es el más caro de todos, porque pone el precio de los demás.",
  "Esto es lo que me habría gustado saber sentada en aquellas sillas de plástico, y es el criterio que ahora llevo a cada entrevista. Una entrevista no es un examen que apruebas o suspendes: es una comprobación en las dos direcciones. Si te hablan del sueldo antes que del trabajo, te están diciendo cómo te van a tratar cuando ya estés dentro. Si nadie te pregunta qué sabes hacer, es que no les importa, y lo que no les importa al contratarte no les va a importar al pagarte. Y si la única pregunta es si aceptas, la respuesta que te protege no es un sí rápido ni un portazo: es devolver la conversación a tu valor. «Antes de hablar de sueldo, déjame contarte qué puedo hacer por este puesto». Quien quiere contratarte a ti, escucha. Quien quiere alquilar a cualquiera, se impacienta. Y esa impaciencia también es información, de la que vale dinero.",
  "El mapa que nos dieron era sencillo: estudia, titúlate, encuentra un empleo estable, y el resto viene solo. Ese mapa ya no describe el territorio. Los títulos ya no garantizan el sueldo, el empleo estable dura lo que dura un trimestre y hay máquinas haciendo en minutos tareas que antes ocupaban a una persona entera. Seguir caminando con el mapa viejo no te hace constante: te hace llegar, una y otra vez, a la misma sala sin ventana, a aceptar en el minuto uno lo que te ofrezcan.",
  "Yo ya no busco que una entrevista me salve. Busco ingresos que no dependan de que un desconocido me alquile barato, y un camino que pueda construir con lo que sé hacer en vez de esperar a que alguien me lo autorice. Cómo se hace eso, ruta a ruta, con qué orden y con qué errores evitar, no cabe en esta escena. Vive en el libro. Lo que sí te dejo aquí, entero, es lo que contesté en aquellos cuatro minutos, porque quizá tu próxima entrevista también dure cuatro, y mereces entrar sabiendo que la pregunta importante no es si te eligen. Es si tú los eliges a ellos.",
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
          Cuatro minutos
        </h1>
        <div className="space-y-6 text-lg leading-[1.85] text-[#20201E]">
          {PARRAFOS.map((parrafo, i) => (
            <p key={i}>{parrafo}</p>
          ))}
        </div>

        <hr className="border-[#DED7CC] my-14" />

        <div className="bg-[#FCFAF6] border border-[#DED7CC] p-8 space-y-5">
          <p className="text-base md:text-lg leading-relaxed text-[#20201E]">
            Esta escena es inédita, pero el mapa nuevo que insinúa ocupa un libro entero: qué hacer cuando estudiar ya no basta, cómo construir ingresos y un camino propio cuando las reglas han cambiado. <em>Te prometieron un futuro. Te ha tocado otro.</em>, de José M. Mestres.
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
            Y si te has reconocido, sigue leyendo: <Link href="/lecturas/la-factura-de-enero/" className="underline hover:text-[#713B40]">el caso inédito de <em>Cobro cuando me pagan</em></Link> y <Link href="/lecturas/la-siguiente-frase/" className="underline hover:text-[#713B40]">la escena inédita de <em>No eres antisocial</em></Link> también están en papeldesobra.com.
          </p>
        </div>
      </article>
    </section>
  );
}
