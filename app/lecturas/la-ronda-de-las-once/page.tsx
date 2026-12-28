import type { Metadata } from 'next';
import Link from 'next/link';
import { LECTURAS } from '@/lib/lecturas';

const SITE_URL = 'https://papeldesobra.com';
const lectura = LECTURAS.find((l) => l.slug === 'la-ronda-de-las-once')!;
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
  "A las once de la noche, Curro hace su ronda. No lleva uniforme ni linterna ni nada que lo delate: lleva el móvil en el bolsillo y la libreta de papel de la papelería bajo el brazo, como un señor que vuelve de comprar el pan a deshoras. Su ronda tiene veinticinco paradas, y en ninguna llama a la puerta. Solo comprueba, con la yema del dedo, que cada cajita de metal sigue colgando donde tiene que colgar y que ninguna se ha quedado sin pila. Porque esa es la avería más tonta y la que sale más cara: si un turista no puede abrir la caja de las llaves a las doce de la noche, te llama cabreado a las doce y cinco.",
  "Curro tiene cuarenta y siete años, quince de recepcionista de hotel a la espalda y, desde 2016, una empresa que no existe en ningún papel del Estado. Administra veinticinco pisos de diecinueve dueños en Triana y Los Remedios. Diecinueve pisos tienen su permiso de la Junta y duermen tranquilos. Los otros seis no tienen papeles de nadie: no salen en encuestas, no salen en el telediario, no salen en las estadísticas con las que el Gobierno celebra en la tele que la oferta ilegal ha bajado. Seis puertas muy reales, con seis cajas de metal colgando y seis códigos secretos apuntados en el móvil de un hombre al que el Estado es incapaz de encontrar.",
  "La tercera parada de la ronda es su portal favorito, si es que un hombre puede tener un portal favorito entre veinticinco. Doce puertas. Él lo sabe porque las ha contado como se cuentan las cosas que importan: despacio y más de una vez. De las doce, nueve son suyas. No suyas de propiedad, que Curro no es dueño de nada; suyas de llave. En las otras tres todavía vive gente: una pareja joven que llegó hace dos años y ya habla de irse, un señor mayor que baja a por el periódico a las siete en punto, y Carmen, la del bajo, que lleva cuarenta años en el mismo piso y conoce el portal mejor que el administrador.",
  "Carmen está en la puerta cuando él llega, con la bolsa de la basura en la mano y esa educación tensa y fría de quien no tiene ninguna intención de gritar, pero no va a aguantar ni una tontería más.",
  "—Curro. Los de anoche, otra vez. A las tres, arrastrando la maleta por la escalera como si fuera un tambor.",
  "—Ya lo sé, Carmen. Ya les he escrito. Esta noche no duerme nadie ahí arriba, se lo prometo.",
  "Y cumple, porque Curro cumple siempre: es de los pocos que se plantan en un piso a las dos de la mañana y apagan la fiesta a las bravas. Carmen lo sabe. Por eso, cuando tiene un problema de ruido, no llama a la policía ni al Ayuntamiento. Llama a Curro. El pirata le soluciona en una noche lo que la ley no le ha solucionado en seis años, y esa es la parte de esta historia que nadie quiere contar en voz alta: el mercado negro también pone orden, solo que sin garantías, sin contrato y sin que nadie responda si un día pasa algo.",
  "Carmen deja la bolsa en el contenedor y, antes de entrar, se queda mirando los buzones. Doce buzones. En nueve, el nombre está tachado con cinta adhesiva, porque a un turista no le llegan cartas y a un dueño que vive lejos tampoco. Quedan tres nombres. El suyo es el de abajo del todo, escrito a mano, con la letra de cuando tenía la vista entera.",
  "—Mi nieta busca piso en el barrio —dice, sin mirarlo—. Trabaja en el hospital. ¿Tú no sabrás de alguno que se quede libre?",
  "Curro sabe de veinticinco pisos. Sabe qué noche entra cada turista, qué código abre cada caja y cuánto cobra cada dueño a fin de mes. Sabe que el piso de la segunda planta, el que fue de la familia de Carmen durante treinta años, duerme esta noche a cuatro alemanes que pagan en tres noches lo que la nieta podría pagar en un mes. Sabe todo eso y, sin embargo, la única respuesta honesta que tiene es la que menos le gusta dar.",
  "—Ahora mismo, Carmen, libre no hay ninguno. En cuanto sepa algo, usted es la primera.",
  "Es mentira y es verdad a la vez, que es como son casi todas las frases importantes de este negocio. Libre no hay ninguno porque ninguno está en alquiler para vivir. Y ella es la primera, porque si algún día un dueño decide volver a alquilar como antes, Curro se lo dirá a Carmen antes que a nadie. Solo que ese día no llega nunca, porque las cuentas no salen: un piso que duerme turistas quince noches al mes gana lo que un vecino no puede pagar en treinta. No hace falta ser un monstruo para hacer esa cuenta. Basta con tener una calculadora.",
  "Carmen entra en su casa. Se oye la puerta, luego la cadena, luego el silencio de un portal donde ya casi nadie vive pero donde duerme todo el mundo. Curro sigue su ronda: parada cuatro, parada cinco, parada seis. Cajita, código, pila. Cajita, código, pila. Veinticinco puertas, y en ninguna le espera nadie.",
  "Es en la parada catorce cuando le vibra el móvil. Un mensaje de un número que no tiene guardado. Sin foto, sin nombre, sin el saludo de quien quiere reservar un fin de semana en Sevilla. Solo una frase, escrita con la calma de quien no tiene ninguna prisa:",
  "«Sabemos lo de los seis pisos».",
  "Curro se queda quieto en mitad de la calle, con la libreta bajo el brazo y las llaves de medio barrio en el bolsillo. Mira la pantalla. Mira la cajita que tiene delante, colgando de la reja, con su código de cuatro cifras que solo saben un turista alemán y él. Y hace lo único que sabe hacer desde 2016: cambia el código, lo apunta en la libreta con su caligrafía perfecta de antiguo recepcionista, y sigue andando como si no hubiera pasado nada.",
  "Porque en su oficio, que alguien sepa algo no es lo grave. Lo grave es descubrir quién lo sabe: si es un vecino harto, si es un dueño asustado o si es alguien con una placa y una lista. Y eso, de momento, no lo sabe ni Curro.",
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
          La ronda de las once
        </h1>
        <div className="space-y-6 text-lg leading-[1.85] text-[#20201E]">
          {PARRAFOS.map((parrafo, i) => (
            <p key={i}>{parrafo}</p>
          ))}
        </div>

        <hr className="border-[#DED7CC] my-14" />

        <div className="bg-[#FCFAF6] border border-[#DED7CC] p-8 space-y-5">
          <p className="text-base md:text-lg leading-relaxed text-[#20201E]">
            Esta escena es inédita, pero Curro lleva un libro entero guardando llaves: él y los vecinos, fruteros, inspectores y dueños de un país donde las casas han dejado de ser para vivir. <em>Aquí ya no vive nadie</em>, de José M. Mestres.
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
            Y si te has reconocido, sigue leyendo: <Link href="/lecturas/el-domingo-que-me-sente-a-la-mesa/" className="underline hover:text-[#713B40]">el capítulo inédito de <em>No me he vuelto borde</em></Link> y <Link href="/lecturas/el-acta-que-no-firme/" className="underline hover:text-[#713B40]">la escena de oficina de <em>Vete a freír espárragos</em></Link> también están en papeldesobra.com.
          </p>
        </div>
      </article>
    </section>
  );
}
