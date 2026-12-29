import type { Metadata } from 'next';
import Link from 'next/link';
import { LECTURAS } from '@/lib/lecturas';

const SITE_URL = 'https://papeldesobra.com';
const lectura = LECTURAS.find((l) => l.slug === 'la-colecta')!;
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
  "Martes, 10:07. Estoy en mitad de un informe que nadie leerá entero cuando el móvil vibra sobre la mesa. Grupo del trabajo. Primer mensaje, de Nuria: «El viernes es el cumpleaños de Óscar». Segundo, de la misma Nuria, nueve segundos después: «¿Hacemos colecta?». Tercero, y este es el importante: «Marta, ¿te encargas tú como siempre?».",
  "Como siempre. Dos palabras que en una oficina significan que ya tienes el cargo, aunque nadie te lo haya dado, nadie te lo pague y nadie recuerde cuándo empezó. Yo sí lo recuerdo. Empezó hace nueve años, un jueves en el que nadie había comprado nada para el cumpleaños de una compañera que se jubilaba, y yo bajé a la pastelería de la esquina en mi media hora de comer. Alguien dijo «a Marta se le da bien esto» y la frase se quedó pegada a mi mesa como un pósit que nadie retira.",
  "Desde entonces soy, sin nombramiento, el departamento de cumpleaños de la oficina. Organizo la colecta, compro la tarta, compro el regalo, compro las velas y compro, de paso, las servilletas, los platos y los vasos que nadie recuerda hasta que la tarta ya está cortada. En Navidad, la cesta. Cuando operaron a la madre de Rubén, el ramo. Cuando nació la hija de Lidia, el peluche y la tarjeta firmada por dieciocho personas, tres de las cuales tuve que perseguir por el pasillo como una cobradora de morosos.",
  "Porque esa es la otra parte, la que no se ve en la foto. Somos dieciocho. A cinco euros por cabeza, noventa. Nunca hay noventa. Hay setenta y cinco, un «te lo doy mañana» que dura tres semanas y dos personas que ponen tres euros «porque total, es un detalle». Yo adelanto el dinero, yo hago las cuentas en un papelito, yo pongo la diferencia sin decir nada para no montar una escena por diez euros. Diez euros por cumpleaños, nueve años de cumpleaños: haced la cuenta vosotros, que yo ya la hice un día en el autobús y tuve que bajarme una parada antes para que me diera el aire.",
  "Y conste, porque quiero ser justa aunque me cueste: nadie me lo pidió. La primera vez me ofrecí yo. La segunda también. La tercera ya no hizo falta ofrecerse, porque la costumbre había hecho el trabajo sucio: lo que una hace dos veces por gusto, a la tercera ya es su obligación, y a la cuarta, si no lo hace, es que está rara, enfadada o deprimida. Nunca es que simplemente no quiere.",
  "Esa mañana, además, yo ya llevaba lo mío. El informe, la reunión de las doce, un correo de un cliente que empezaba con «como ya te comenté» y que significaba que no me lo había comentado nunca. Miré el grupo. Dieciocho personas esperando a que yo dijera «vale, me encargo», que es la frase que llevo nueve años diciendo con la misma energía con la que se firma un parte de incidencias.",
  "Escribí primero la versión amable, la de siempre, con excusa incluida: «Esta semana voy fatal, ¿puede encargarse otra persona?». La borré. No voy fatal. Voy como siempre, que es otra cosa. Escribí la versión mentirosa, la del dentista. La borré también. No quería una excusa: una excusa es pedir permiso, y yo no estaba pidiendo permiso para nada. Quería dejar de ser infraestructura. Que la oficina descubriera, aunque fuera por una vez, que las tartas no aparecen solas en la sala de reuniones como el maná.",
  "Y contesté una sola frase:",
  "«Este año no organizo la colecta: pongo mi parte, como tarta y me voy a mi hora, como todo el mundo».",
  "Silencio. Veintitrés minutos de silencio en un grupo que contesta en once segundos cuando alguien manda un meme y en cuatro cuando hay que pedir un favor. Dejé el móvil boca abajo y seguí con el informe, que de repente me pareció un documento apasionante. Cada pocos minutos miraba la pantalla de reojo, como quien mira una olla que no sabe si va a hervir o a explotar.",
  "La primera en contestar fue Nuria: «¿Estás enfadada?». Luego Óscar, el cumpleañero, apurado: «Eh, que no hace falta hacer nada, de verdad». Luego alguien puso «Marta dimite» con tres emoticonos de risa, que es la manera que tiene una oficina de decir una verdad sin hacerse responsable de ella.",
  "Y entonces pasó lo que en nueve años no había pasado nunca. Rubén, el mismo del ramo, el que jamás había organizado ni su propio cajón, escribió: «Yo me encargo. Hacedme un bizum a mí». Lidia, acto seguido: «Yo compro la tarta, que sé dónde la hacen buena». Y la becaria, que lleva dos meses y todavía pide perdón por usar la impresora: «Yo compro las velas y las servilletas». En cuatro mensajes se repartió lo que yo llevaba haciendo sola desde antes de que la becaria terminara el instituto.",
  "Nuria me escribió por privado, fuera del grupo: «Oye, ¿estás bien? Tú no eres así».",
  "Miré el mensaje un rato. Pensé en contestar con toda la historia: los nueve años, los diez euros, las persecuciones por el pasillo, la cesta de Navidad que monté un año con fiebre porque «total, Marta, tú ya sabes cómo va». No lo hice. Hay explicaciones que, de tanto darlas, se convierten en otra colecta más, y yo ya había puesto mi parte.",
  "«Estoy estupendamente», contesté. «Hoy solo soy una compañera más».",
  "El viernes hubo tarta. De chocolate, que a Óscar le encanta y yo lo sabía, pero también lo sabía Lidia, resulta. Faltaron vasos, alguien bajó a comprarlos y nadie murió por el camino. Rubén recogió el dinero en dos días, que es un récord que yo jamás alcancé, y sobraron seis euros que metió en un sobre para el siguiente cumpleaños, con una letra horrible que decía «FONDO CUMPLES». Cantamos. Comí mi trozo sentada en el borde de la mesa, sin servir a nadie, sin recoger platos, sin mirar el reloj calculando cuánto me quedaba para terminar lo mío. A mi hora cogí el bolso y me fui, y la oficina siguió en pie, con sus paredes y todo.",
  "Por la noche, en el grupo, Óscar mandó la foto: dieciocho personas, una tarta a medias y un mensaje debajo: «Gracias a todos».",
  "Todos. Llevo nueve años detrás de esa palabra, organizándola, y el viernes estuve dentro de ella por primera vez. No me he vuelto borde. Es que la colecta salió, la tarta salió, y yo, por fin, también salí: a mi hora.",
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
          La colecta
        </h1>
        <div className="space-y-6 text-lg leading-[1.85] text-[#20201E]">
          {PARRAFOS.map((parrafo, i) => (
            <p key={i}>{parrafo}</p>
          ))}
        </div>

        <hr className="border-[#DED7CC] my-14" />

        <div className="bg-[#FCFAF6] border border-[#DED7CC] p-8 space-y-5">
          <p className="text-base md:text-lg leading-relaxed text-[#20201E]">
            Esta escena es inédita, pero Marta lleva un libro entero
            rebelándose así: en casa, en el trabajo, con su madre y con las
            madres del colegio. La primera vez que dijo que no en casa, la
            que más le costó de todas, se cuenta en{' '}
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
            Y si te has reconocido, sigue leyendo: <Link href="/lecturas/el-domingo-que-me-sente-a-la-mesa/" className="underline hover:text-[#713B40]">el domingo en que Marta se sentó a la mesa</Link> y <Link href="/lecturas/el-acta-que-no-firme/" className="underline hover:text-[#713B40]">la escena de oficina de <em>Vete a freír espárragos</em></Link> también están en papeldesobra.com.
          </p>
        </div>
      </article>
    </section>
  );
}
