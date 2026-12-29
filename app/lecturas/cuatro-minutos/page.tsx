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
  "Me llamaron por mi nombre de pila, mal pronunciado. La sala era un despacho sin ventana con una mesa, dos sillas y un hombre que no se levantó. No me preguntó qué sabía hacer. No me preguntó por el máster, ni por las prácticas, ni por qué quería aquel puesto. Me preguntó si tenía disponibilidad total.",
  "«Aquí somos una familia, no miramos el reloj», dijo, como si fuera una buena noticia. Que habría tardes. Que algún sábado, «cuando haga falta». Que la incorporación era inmediata, a ser posible mañana. No habló de contrato. No dijo cuántas horas serían, ni cómo se compensaban esas tardes y esos sábados, ni quién decidía cuándo hacía falta. Solo sonreía y esperaba mi sí, como quien ya ha dado por hecho que lo va a tener.",
  "Fíjate en lo que me estaban pidiendo en realidad. No un trabajo: una entrega. Mi tiempo entero, sin bordes, a cambio de una promesa de familia. Y fíjate también en el truco de la palabra: en una familia no se fichan las horas ni se negocia, porque negociar suena a deslealtad. Quien te llama familia en el minuto dos no te está ofreciendo cariño. Te está pidiendo que no preguntes.",
  "Yo pregunté. Una sola cosa, con la voz más tranquila que pude encontrar: «Esas horas fuera de horario, ¿se pagan o se devuelven en días?».",
  "Se le borró la sonrisa. No del todo, solo lo justo para que se viera lo que había debajo. «Ya empezamos mal», dijo. «Aquí buscamos gente comprometida». Y ahí se acabó la entrevista. No me contrataron. La puerta se cerró detrás de mí con un clic muy suave, de esos que no hacen ruido y lo dicen todo. En el pasillo me temblaban las manos. En el autobús de vuelta lloré un poco, de rabia y de vergüenza, porque una parte de mí pensaba que acababa de tirar mi única oportunidad por hacer una pregunta, y que las preguntas no pagan el alquiler.",
  "Tardé meses en entender lo que había pasado en aquella sala. Aquella pregunta era el examen, pero no el mío: el suyo. Yo no estaba pidiendo un privilegio; estaba pidiendo saber las reglas antes de firmar nada. Y quien se impacienta ante esa pregunta ya te ha contestado cómo te tratará dentro. Si preguntar por tus horas suena a falta de compromiso antes de entrar, dentro sonará a problema cada vez que las defiendas. La impaciencia de ese hombre fue la respuesta más honesta de los cuatro minutos.",
  "Esto es lo que me habría gustado saber sentada en aquellas sillas de plástico, y es el criterio que ahora llevo a cada entrevista. Cuando te pidan disponibilidad total, no contestes sí ni no: pregunta cómo se compensa. «¿Esas horas se pagan o se devuelven en días?». «¿El horario del contrato es el que se cumple?». Una empresa seria contesta sin ofenderse, porque tiene una respuesta. Una que busca entrega sin límites se incomoda, y esa incomodidad también es información, de la que vale dinero. Una entrevista no es un examen que apruebas o suspendes: es una comprobación en las dos direcciones. Tú también estás entrevistando.",
  "El mapa que nos dieron era sencillo: estudia, titúlate, encuentra un empleo estable, y el resto viene solo. Ese mapa ya no describe el territorio. Los títulos ya no garantizan un ingreso, el empleo estable dura lo que dura un trimestre y hay máquinas haciendo en minutos tareas que antes ocupaban a una persona entera. Seguir caminando con el mapa viejo te lleva, una y otra vez, a la misma sala sin ventana, a decir que sí a todo en el minuto dos por miedo a quedarte fuera.",
  "Yo ya no busco que una entrevista me salve. Busco ingresos que no dependan de entregar mi tiempo entero a quien no quiere ni explicarme las reglas, y un camino que pueda construir con lo que sé hacer en vez de esperar a que alguien me lo autorice. Cómo se hace eso, ruta a ruta, con qué orden y con qué errores evitar, no cabe en esta escena. Vive en el libro. Lo que sí te dejo aquí, entero, es lo que pregunté en aquellos cuatro minutos, porque quizá tu próxima entrevista también dure cuatro, y mereces entrar sabiendo que la pregunta importante no es si te eligen. Es si tú los eliges a ellos.",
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
            Esta escena es inédita, pero el mapa nuevo que insinúa ocupa un libro entero: qué hacer cuando estudiar ya no basta, qué rutas de ingreso quedan y en qué orden recorrerlas cuando las reglas han cambiado. <em>Te prometieron un futuro. Te ha tocado otro.</em>, de José M. Mestres.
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
