import type { Metadata } from 'next';
import Link from 'next/link';
import { LECTURAS } from '@/lib/lecturas';

const SITE_URL = 'https://papeldesobra.com';
const lectura = LECTURAS.find((l) => l.slug === 'el-domingo-que-me-sente-a-la-mesa')!;
const url = `${SITE_URL}/lecturas/${lectura.slug}/`;

export const metadata: Metadata = {
  title: `${lectura.title} — Capítulo inédito | Papel de Sobra`,
  description: lectura.description,
  alternates: { canonical: url },
  openGraph: {
    title: `${lectura.title} — Capítulo inédito | Papel de Sobra`,
    description: lectura.description,
    type: 'article',
    locale: 'es_ES',
    url,
    siteName: 'Papel de Sobra',
    images: [{ url: '/images/logo-papel-de-sobra.jpeg', alt: 'Papel de Sobra — Libros para entender el presente' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${lectura.title} — Capítulo inédito | Papel de Sobra`,
    description: lectura.description,
    images: ['/images/logo-papel-de-sobra.jpeg'],
  },
};

const PARRAFOS: string[] = [
  "Sábado, 09:14. Estoy desayunando de pie, que es como desayunan las madres: con una mano en la taza y la otra ya trabajando. En la encimera, la lista de la compra. En la cabeza, la otra lista, la que nadie ve: el arroz para doce, el pescado que el niño de mi cuñada no come, el entrante que mi suegro exige como si fuera un derecho constitucional, el vino que le gusta a mi hermano, el postre que trae mi cuñada para sentirse partícipe, y las sillas. Siempre faltan dos sillas. Llevo veinte años pidiendo sillas a la vecina como quien pide asilo político.",
  "El móvil vibra. Grupo familiar. Primer mensaje, de mi madre:",
  "«Marta, ¿mañana comemos en tu casa?»",
  "No es una pregunta. Una pregunta admite un no. Esto es una notificación administrativa con signos de interrogación de cortesía, como las multas.",
  "Segundo mensaje, nueve y dieciséis: «Es que en la nuestra no cabemos». Claro. En la vuestra no cabéis porque vuestro salón está ocupado por un sofá de tres plazas, dos sillones y la colección de elefantes de porcelana que nadie puede tocar desde 1998. En la mía cabemos porque yo muevo muebles, junto mesas y convierto el pasillo en una sucursal del comedor. La diferencia no es el espacio. La diferencia es quién hace el Tetris.",
  "Tercero, mi cuñada, generosa: «Yo llevo el postre, no te preocupes». El postre. Veinte minutos y una bandeja de la pastelería, y entra por la puerta como una ONG. Yo llevo dos días: comprar el sábado, cocinar el domingo, recoger el domingo por la noche y seguir encontrando vasos el lunes debajo del sofá como si fueran fósiles de una civilización que bebió mucho y ayudó poco.",
  "Siguen llegando. «¿Puedes hacer aquel arroz que te sale tan bueno?» «El niño no come pescado, eh.» «Tu suegro dice que sin entrantes no es comida.» «¿A qué hora quedamos? Dilo tú, que eres la que organiza.»",
  "La que organiza. Me encanta. Organizar, en mi familia, significa que yo pienso, yo compro, yo cocino, yo sirvo, yo recojo y yo sonrío, mientras los demás organizan su llegada con las manos en los bolsillos. Soy la directora general de un restaurante que solo abre los domingos, no cobra y encima pone la casa.",
  "Catorce mensajes. Ni uno pregunta si me apetece. Ni uno dice «esta vez cocino yo». En veinte años de domingos he servido unas mil comidas. Mil. Si cobrara el menú a precio de bar de barrio, tendría la hipoteca pagada y un apartamento en la playa con vistas a no cocinar nunca más.",
  "Antes, mi respuesta era automática, como el saludo del contestador: «Vale, a las dos. Traed pan». Y el sábado al mercado con la lista en la cabeza, y el domingo con el delantal puesto, probando el arroz de pie mientras los demás se sientan, brindan y me dicen «siéntate un rato, mujer», que es la frase que se dice a la camarera cuando ya no queda nada que servir.",
  "Pero algo cambió desde el pasillo de los congelados. No voy a contar todavía qué. Digamos que desde hace unas semanas tengo una cita los jueves a las cinco que nadie en esta familia conoce, y que salgo de allí con la cabeza rara, como quien sale del dentista con media cara dormida: todo sigue en su sitio, pero ya no siento lo mismo al morder. He empezado a contar: cuántas horas, cuántas veces, cuántos «total, tú». Y la cuenta no sale. Nunca ha salido. Solo que antes no la miraba, porque mirar la cuenta da vergüenza, como mirarse el extracto del banco en enero.",
  "Escribo despacio, con el pulgar temblando un poco, que una cosa es tener límites y otra no tener miedo. Borro. Vuelvo a escribir. Pienso en mi madre leyendo esto con las gafas en la punta de la nariz. Pienso en el silencio que va a caer en el grupo, ese silencio de familia ofendida que dura tres días y se comenta en el grupo paralelo, el que existe sin mí, porque todas las familias tienen un grupo sin ti y lo sabes.",
  "Y aun así, envío:",
  "«Este domingo no cocino. Si queréis, reservamos en un sitio y pagamos a escote. Yo también quiero sentarme a la mesa.»",
  "Silencio. Once minutos. Once minutos en un grupo que contesta en once segundos cuando hay que pedir un favor. Dejo el móvil boca abajo, me siento —sentada, como una persona— y termino el café. Me sabe a café y a otra cosa: a sábado. A sábado de verdad, de los que tiene la gente que no es el departamento de eventos de su familia.",
  "La primera en contestar es mi cuñada, la del postre: «Pues mira, me parece bien. Llevas años cocinando tú». Luego mi hermano: «Reservad donde queráis, yo pago las bebidas». Mi suegro no dice nada, que en mi suegro es casi un aplauso.",
  "Mi madre tarda más. Mi madre escribe lo que estaba escrito desde el principio de los tiempos:",
  "«Hija, qué borde te has vuelto».",
  "Miro la pantalla y sonrío. Borde. Veinte años cocinando gratis, mil comidas, dos mil sillas pedidas a la vecina, y el primer domingo que me siento a la mesa, borde.",
  "Contesto con la frase que llevaba meses ensayando sin saberlo:",
  "«No me he vuelto borde, mamá. Antes era gratis».",
  "Mi hermano me escribe por privado, fuera del grupo: «Oye. ¿Qué te ha pasado? Tú antes no eras así».",
  "Miro el mensaje un rato. En el cajón de la cocina, debajo de las pilas y de las gomas del pelo, hay una tarjeta de cartulina color crema, de esas gruesas que huelen a dinero y a paz interior. No se lo digo. Todavía no. Hay cosas que una se guarda hasta saber si funcionan.",
  "«Nada», contesto. «Que he hecho cuentas»."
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
          Capítulo inédito
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-normal leading-tight mb-14">
          El domingo que me senté a la mesa
        </h1>
        <div className="space-y-6 text-lg leading-[1.85] text-[#20201E]">
          {PARRAFOS.map((parrafo, i) => (
            <p key={i}>{parrafo}</p>
          ))}
        </div>

        <hr className="border-[#DED7CC] my-14" />

        <div className="bg-[#FCFAF6] border border-[#DED7CC] p-8 space-y-5">
          <p className="text-base md:text-lg leading-relaxed text-[#20201E]">
            Este capítulo es inédito, pero Marta lleva un libro entero
            rebelándose así: en casa, en el trabajo, con su madre, con las
            madres del colegio y consigo misma. 
            <em>No me he vuelto borde: antes era gratis</em>, de T. S. Usera.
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
            Y si te has reconocido, sigue leyendo: <Link href="/lecturas/el-acta-que-no-firme/" className="underline hover:text-[#713B40]">la escena de oficina de <em>Vete a freír espárragos</em></Link> y <Link href="/lecturas/la-ronda-de-las-once/" className="underline hover:text-[#713B40]">el barrio de <em>Aquí ya no vive nadie</em></Link> también están en papeldesobra.com.
          </p>
        </div>
      </article>
    </section>
  );
}
