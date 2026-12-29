import type { Metadata } from 'next';
import Link from 'next/link';
import { LECTURAS } from '@/lib/lecturas';

const SITE_URL = 'https://papeldesobra.com';
const lectura = LECTURAS.find((l) => l.slug === 'la-carta')!;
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
  "A mi vecina le han subido el alquiler un cuarenta por ciento. Tiene ochenta años y lleva cincuenta en el piso, y ayer bajó al portal con una carta en la mano, el abrigo ya puesto y el bolso colgado del brazo, como quien va a hacer un recado del que no piensa volver igual.",
  "—Vecino, ¿me acompañas? Es que sola no me atrevo.",
  "Rosario llegó a este segundo piso con treinta años, un marido recién casado y una maleta que pesaba más que ella. En ese piso crió a dos hijos, cuidó a su madre hasta el final y enterró a su marido hace ya nueve años. Conoce cada peldaño de la escalera por el sonido que hace, sabe qué vecino baja a qué hora y todavía riega las macetas del rellano, aunque en el rellano ya casi no queda nadie a quien le importe que haya macetas. Cincuenta años de vida caben en un piso. Lo que no cabe, al parecer, es una vecina de ochenta en los planes del dueño.",
  "La carta venía con membrete de una inmobiliaria y empezaba con un «estimada señora» de esos que anuncian que lo que viene detrás no es nada estimado. Le comunicaban, con mucha educación y ninguna vergüenza, la «actualización de la renta a precios de mercado»: de quinientos veinte euros a setecientos veintiocho, desde el mes que viene. Un cuarenta por ciento de golpe, después de cincuenta años pagando sin un solo retraso. Tenía que firmar la aceptación antes del día quince y, si no firmaba, se entendía que no renovaba y debía entregar las llaves al terminar el contrato. En la carta no aparecía la palabra turistas ni una sola vez. No hacía falta. En este barrio ya sabemos leer entre líneas: un piso como el suyo, dormido por turistas de fin de semana, gana en quince noches lo que Rosario no puede pagar en treinta días. No hace falta ser un monstruo para hacer esa cuenta. Basta con tener una calculadora.",
  "Doscientos ocho euros más al mes. Esa es la cifra que Rosario llevaba en la cabeza cuando bajó al portal, repetida como se repiten las cosas que no se entienden: doscientos ocho, doscientos ocho. Con su pensión, doscientos ocho euros no son un ajuste. Son la compra de medio mes, o la calefacción de todo el invierno, o el principio de irse de su casa sin haberlo decidido ella.",
  "—¿Adónde vamos, Rosario?",
  "—A la inmobiliaria. A firmar. Si no firmo, me echan, y yo a mi edad no tengo adónde ir. A lo mejor, si me ven la cara, me lo dejan en menos.",
  "Ahí estaba el plan de Rosario: ir a pedir perdón por seguir viva en su propia casa, y firmar lo que le pusieran delante antes de que se enfadaran. Le dije que antes de firmar nada íbamos a hacer una parada. A dos calles del portal hay una asociación de vecinos con una mesa, dos sillas y una abogada joven que revisa cartas como esa todas las semanas. Rosario se resistió lo justo, que es lo que se resiste quien no quiere líos: que el dueño siempre se había portado bien, que su hijo decía que no se metiera en pleitos, que a ver si por protestar iba a ser peor. Al final caminó conmigo, despacio, agarrando la carta con las dos manos como si se le pudiera escapar.",
  "Por el camino nos cruzamos con lo de siempre: una maleta arrastrándose sobre los adoquines, una caja de llaves colgando de una reja, dos muchachos mirando el móvil buscando un portal que para ellos no es un portal, es un código de entrada. Rosario no los miró. Lleva años sin mirarlos, que es la manera que tiene de seguir creyendo que vive en su barrio.",
  "En la asociación, la abogada leyó la carta dos veces y luego pidió el contrato. Rosario lo traía en una carpeta de cartón con cincuenta años de recibos ordenados por años, porque hay una generación que guarda los papeles como si los papeles fueran a defenderla. Y esta vez, mira por dónde, la defendieron. La abogada señaló una fecha con el dedo y nos lo explicó sin latín: el contrato de Rosario seguía en prórroga hasta el año que viene. Hasta esa fecha, la renta era la que era, quinientos veinte euros, y nadie podía subírsela un cuarenta por ciento de un mes para otro ni pedirle que firmara una renuncia anticipada con la amenaza de las llaves. La carta no era ilegal por lo que pedía. Era algo más sencillo y más sucio: llegaba casi un año antes de tiempo, a ver si colaba.",
  "—¿Entonces no me voy? —preguntó Rosario, muy bajito, como si la pregunta pudiera estropear la respuesta.",
  "—De momento, no. Y cuando llegue la fecha, cualquier cambio tendrá que venir por escrito y con su plazo. Nada de firmar en un mostrador con miedo.",
  "La abogada llamó a la inmobiliaria desde allí mismo, con el altavoz puesto para que Rosario lo oyera todo. Al otro lado, una empleada leyó, tecleó, se quedó callada un momento de esos que valen oro y al final dijo que había sido «un envío anticipado, un error de fechas en el sistema». Que no se preocupara, que la carta quedaba sin efecto. Rosario escuchó la disculpa con la espalda muy recta y, cuando la empleada ya se despedía, se inclinó hacia el teléfono y dijo la única frase que llevaba preparada desde que salió de casa, aunque no era la que ella creía:",
  "—Mándemelo por carta, por favor. Que yo las cartas las guardo todas.",
  "Volvimos al portal por la misma calle, pero Rosario ya no agarraba el sobre con las dos manos. Lo llevaba doblado en el bolso, junto a la carpeta de los recibos, y subió la escalera a su ritmo, peldaño a peldaño, saludando a las macetas del rellano como se saluda a quien te ha esperado. Antes de entrar en su casa se paró frente a los buzones y los miró un rato, los nombres escritos a mano y las tapas con cinta adhesiva donde ya no llega correo de nadie.",
  "—Cuando yo llegué, aquí vivíamos todos —dijo—. Ahora cuenta tú, si te atreves.",
  "Me puse a contarlos. Conté los nombres que quedaban y las cintas que los tapaban, despacio y dos veces, como se cuentan las cosas que importan. Llegué a una cifra que no me gustó nada y dejé de contar, porque hay cuentas que uno prefiere no terminar en voz alta delante de una vecina de ochenta años que acaba de ganar un año más en su casa.",
  "Esa noche, como casi todas las noches, se oyó una maleta en la escalera a una hora en la que antes solo se oía la tele del vecino. El dueño de Rosario esperará, la inmobiliaria corregirá la fecha en su sistema y el año que viene la carta volverá, puntualmente, como vuelven las cosas que tienen una calculadora detrás. Pero esta noche Rosario duerme en su piso, con su renta de siempre y su carpeta de recibos en el cajón. Un año, a los ochenta, no es poco tiempo. Es exactamente el tiempo que le intentaron quitar con una carta adelantada, y el que ella, acompañada hasta la esquina correcta, se ha quedado.",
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
          La carta
        </h1>
        <div className="space-y-6 text-lg leading-[1.85] text-[#20201E]">
          {PARRAFOS.map((parrafo, i) => (
            <p key={i}>{parrafo}</p>
          ))}
        </div>

        <hr className="border-[#DED7CC] my-14" />

        <div className="bg-[#FCFAF6] border border-[#DED7CC] p-8 space-y-5">
          <p className="text-base md:text-lg leading-relaxed text-[#20201E]">
            Rosario se quedó su año. Cuántos pisos de ese portal ya no son de vecinos es otra cuenta, y es la que <em>Aquí ya no vive nadie</em>, de José M. Mestres, hace portal a portal: los dueños, los turistas, las cajas de llaves y la gente que todavía riega las macetas del rellano.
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
            Y si te has reconocido, sigue leyendo: <Link href="/lecturas/la-ronda-de-las-once/" className="underline hover:text-[#713B40]">la ronda de Curro y sus cajas de llaves</Link> y <Link href="/lecturas/la-colecta/" className="underline hover:text-[#713B40]">la colecta de Marta, de <em>No me he vuelto borde</em></Link> también están en papeldesobra.com.
          </p>
        </div>
      </article>
    </section>
  );
}
