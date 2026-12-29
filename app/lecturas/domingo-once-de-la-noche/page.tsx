import type { Metadata } from 'next';
import Link from 'next/link';
import { LECTURAS } from '@/lib/lecturas';

const SITE_URL = 'https://papeldesobra.com';
const lectura = LECTURAS.find((l) => l.slug === 'domingo-once-de-la-noche')!;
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
  "Domingo, once de la noche. El salón a oscuras, la televisión baja, mi mujer dormida en el otro extremo del sofá con los pies encima de mí, que es la postura oficial de un matrimonio que ha sobrevivido a la semana. Y entonces el móvil, boca arriba sobre el brazo del sofá, se ilumina. Se apaga. Se ilumina otra vez. Tres veces en un minuto, que es el código Morse de mi jefe: no es una urgencia, es una costumbre.",
  "El correo dice así, literal, porque lo he releído las suficientes veces como para recitarlo en un juicio: «Para mañana a primera hora necesito la comparativa de ventas del trimestre actualizada con los datos de cierre. Es importante. Gracias.»",
  "«Es importante.» Dos palabras que no significan nada y lo exigen todo. Importante para quién. Importante desde cuándo. La comparativa lleva en mi bandeja desde el jueves, con fecha de entrega el miércoles, y los datos de cierre no existen hasta el lunes a las diez, que es cuando los publica el sistema. Es decir: me está pidiendo, un domingo a las once de la noche, un documento que no se puede terminar hasta el lunes a media mañana, para entregarlo «a primera hora». La única parte de la petición que se puede cumplir esta noche es la de obedecer. Y esa, sospecho, es exactamente la parte que le interesa.",
  "Porque aquí está la radiografía, y conviene mirarla sin parpadear: tu jefe no te escribe el domingo a las once porque necesite el documento. Te escribe para comprobar que el domingo también es suyo. Cada vez que contestas a esa hora, y sobre todo cada vez que te pones a trabajar a esa hora, le enseñas que tu tiempo libre es una sala de espera de su despacho. No te paga esas horas. Te las cobra en otra moneda: en disponibilidad. Y la disponibilidad, una vez regalada, no se devuelve nunca sin que parezca una traición.",
  "Hace unos meses, yo habría hecho lo de siempre. Habría apartado los pies de mi mujer con cuidado de no despertarla, me habría ido a la cocina con el portátil y habría montado la comparativa con los datos viejos, disfrazados de nuevos, para que el lunes a las ocho hubiera algo en su bandeja con mi nombre. Habría dormido mal, habría llegado el lunes con cara de lunes multiplicada por dos, y él habría abierto el documento a las once y media, sin mirarlo, para pedirme otra cosa.",
  "Pero en el cajón de mi mesa de la oficina, debajo de los cables que nadie sabe de qué son, hay una libreta de tapas negras que nadie conoce. En la primera página hay tres palabras subrayadas, y solo una de las tres soy yo. Desde que lo sé, los correos del domingo se leen distinto: ya no leo lo que pide, leo lo que me está entrenando a hacer.",
  "Así que cojo el móvil. Escribo: «Vale, me pongo ahora.» Lo borro. Escribo: «Perdona, es que los datos no están hasta mañana.» Lo borro también, porque pedir perdón un domingo a las once es confesar un delito que no he cometido. Respiro. Y escribo la línea tal como está en la libreta, sin adornos, sin exclamaciones, sin un solo emoji de esos que usamos para pedir clemencia:",
  "«Recibido. Mañana a las nueve lo reviso y te confirmo si entra en la planificación de la semana.»",
  "Enviar. Móvil boca abajo. La televisión sigue baja, los pies siguen donde estaban y el domingo, milagrosamente, sigue siendo domingo.",
  "Fíjate en lo que hace esa línea, porque cada pieza está puesta a propósito. «Recibido» cierra la única puerta que él podía usar el lunes: la de «no lo viste». Lo vi. Consta. «Mañana a las nueve» pone una hora, y la hora es laboral, y quien pone la hora manda en la escena. «Lo reviso» no es «lo hago»: es examinar antes de prometer, que es lo que hace un profesional y no un recadero. Y «te confirmo si entra en la planificación de la semana» es la joya de la corona: la tarea ya no compite contra mi domingo, compite contra las otras tareas que él mismo me encargó. Si entra, algo sale. Y lo que sale, lo elige él, por escrito. Sin gritos, sin manifiesto, sin copia a nadie. Una línea.",
  "El lunes a las nueve en punto revisé la comparativa. Los datos de cierre, como estaba previsto, no existían todavía. A las nueve y veinte le escribí: «Revisado. Los datos de cierre se publican a las diez; con ellos, la comparativa puede estar el miércoles, como estaba planificado, o mañana si movemos el informe de almacén. Tú me dices qué priorizamos.»",
  "No me contestó hasta las doce. «Déjalo para el miércoles.» Cuatro palabras. La urgencia del domingo a las once de la noche duró exactamente hasta que tuvo que competir con otra de sus urgencias. Y en el pasillo, camino de la máquina de café, me crucé con él. No me miró a la cara. Ni un «gracias», ni un reproche, nada. Porque reprocharme qué: ¿que contesté el domingo a las once de la noche en cuatro minutos? ¿Que el lunes a las nueve estaba revisando su correo? La línea no le dejó ningún sitio donde agarrarse, y un jefe sin sitio donde agarrarse es solo un hombre caminando hacia la máquina de café.",
  "El domingo siguiente, a las once de la noche, el móvil estaba boca arriba sobre el brazo del sofá. La televisión baja. Los pies, en su sitio. Y no se iluminó. No sé si funcionará siempre, ni qué pasará el día que la invasión no sea un correo sino unas vacaciones, un WhatsApp en la cena de Navidad o una llamada «de dos minutos» un sábado. Para eso está el resto de la libreta. Pero esta noche, el domingo es mío, y eso, a estas alturas, ya es una forma de sueldo.",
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
          Domingo, once de la noche
        </h1>
        <div className="space-y-6 text-lg leading-[1.85] text-[#20201E]">
          {PARRAFOS.map((parrafo, i) => (
            <p key={i}>{parrafo}</p>
          ))}
        </div>

        <hr className="border-[#DED7CC] my-14" />

        <div className="bg-[#FCFAF6] border border-[#DED7CC] p-8 space-y-5">
          <p className="text-base md:text-lg leading-relaxed text-[#20201E]">
            Esta escena es inédita, pero la libreta existe: es un manual entero de defensa personal corporativa, con el guion exacto para el correo fuera de horario, la reunión trampa, el WhatsApp de vacaciones y cada emboscada de tu jornada. <em>Vete a freír espárragos (con copia a Dirección)</em>, de José M. Mestres.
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
            Y si te has reconocido, sigue leyendo: <Link href="/lecturas/el-acta-que-no-firme/" className="underline hover:text-[#713B40]">la reunión en la que no firmé el acta</Link> y <Link href="/lecturas/la-colecta/" className="underline hover:text-[#713B40]">la colecta de Marta, de <em>No me he vuelto borde</em></Link> también están en papeldesobra.com.
          </p>
        </div>
      </article>
    </section>
  );
}
