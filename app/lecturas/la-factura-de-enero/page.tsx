import type { Metadata } from 'next';
import Link from 'next/link';
import { LECTURAS } from '@/lib/lecturas';

const SITE_URL = 'https://papeldesobra.com';
const lectura = LECTURAS.find((l) => l.slug === 'la-factura-de-enero')!;
const url = `${SITE_URL}/lecturas/${lectura.slug}/`;

export const metadata: Metadata = {
  title: `${lectura.title} — Caso inédito | Papel de Sobra`,
  description: lectura.description,
  alternates: { canonical: url },
  openGraph: {
    title: `${lectura.title} — Caso inédito | Papel de Sobra`,
    description: lectura.description,
    type: 'article',
    locale: 'es_ES',
    url,
    siteName: 'Papel de Sobra',
    images: [{ url: '/images/logo-papel-de-sobra.jpeg', alt: 'Papel de Sobra — Libros para entender el presente' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${lectura.title} — Caso inédito | Papel de Sobra`,
    description: lectura.description,
    images: ['/images/logo-papel-de-sobra.jpeg'],
  },
};

const PARRAFOS: string[] = [
  "Eres el banco de tu cliente. Lo descubres tarde, como se descubre todo lo importante: cuando ya llevas meses ejerciendo. Él cobra a treinta días. Tú le prestas tu dinero a noventa, sin intereses, sin contrato de préstamo y sin haberlo firmado en ninguna parte. Solo has firmado el trabajo, que es la única parte del trato que se cumple a tiempo.",
  "El trabajo lo hice en enero. No fue un trabajo difuso de esos que se estiran: tenía principio, tenía final y tenía una fecha de entrega que cumplí un jueves, con la satisfacción tonta de quien todavía cree que entregar bien forma parte del negocio. El cliente lo recibió, lo aprobó y me dio las gracias con esa efusividad de los que pagan en palabras porque las palabras no salen de ninguna cuenta.",
  "La factura la emití a principios de febrero. Treinta días, como habíamos hablado. La envié por correo, con su número, su IVA y su vencimiento bien visible, como si poner la fecha en negrita sirviera de algo. Me contestaron que la pasaban a administración. Administración es ese lugar abstracto donde las facturas van a dormir la siesta y del que nadie vuelve con noticias.",
  "La primera semana después del vencimiento llamé con educación. La educación, en estos casos, es un impuesto que pagas tú. Me dijeron que la factura estaba aprobada, que salía en la remesa del viernes. El viernes es un día mítico en la contabilidad de los morosos: todo sale el viernes, y sin embargo el lunes tu cuenta sigue exactamente igual.",
  "La segunda semana la excusa fue el banco. Había habido un problema con la remesa, un error de formato, una devolución que nadie supo explicarme. Yo asentí como si los bancos devolvieran transferencias por capricho y colgué con la sensación de haber participado en una obra de teatro en la que mi papel era creérmelo.",
  "La tercera semana faltaba una firma. La cuarta, la persona que firma estaba de viaje. La quinta, esa persona había vuelto, pero ahora quien faltaba era yo en su sistema de proveedores, como si después de años trabajando para ellos me hubiera convertido en un desconocido con número de factura. Cada semana una excusa nueva, y cada excusa con su tono de verdad incuestionable. Ninguna era mentira del todo, que es lo peor: eran verdades pequeñas puestas al servicio de una mentira grande, que era que no pensaban pagarme todavía.",
  "Mientras tanto, mi vida seguía facturando por su cuenta. La cuota de autónomos no espera a la remesa del viernes. El alquiler no acepta la excusa de la firma que falta. Hacienda, cuando le toca cobrar, no llama con educación ni acepta que le digas que su recibo está aprobado y sale el viernes. Todos cobran a su día. Todos menos yo, que cobraba cuando me pagaban, y eso, dicho así, suena a resignación. En realidad es una descripción exacta del puesto de trabajo.",
  "En marzo dejé de llamar los lunes y empecé a llamar los jueves, por si el viernes mítico necesitaba un empujón. Me dijeron que lo sentían mucho, que ellos también estaban esperando un cobro importante, que en cuanto entrara, salía lo mío. Ahí estaba, por fin, la verdad desnuda: mi dinero dependía de que a ellos les pagara otro, que a su vez estaría esperando a otro, en una cadena en la que el último eslabón siempre es el que no puede amenazar con dejar de trabajar, porque el trabajo ya está hecho.",
  "Porque esa es la clave de todo esto y conviene decirla sin adornos: cuando el trabajo está entregado, tu única mercancía es la paciencia. No tienes nada que retener, nada que negociar, nada que retirar. Tienes un teléfono, un correo y la esperanza de no caer mal, porque caer mal también se paga: el cliente que se ofende tarda todavía más.",
  "Cobré en abril. Un martes cualquiera, sin aviso, la transferencia apareció en la cuenta con la discreción de lo que llega tres meses tarde y pretende pasar desapercibido. Noventa días desde que emití la factura. Casi cuatro meses desde que hice el trabajo. El importe era el mismo, claro. El dinero no crece en el cajón ajeno. Lo único que crece es la lista de cosas que tuviste que aplazar mientras tanto.",
  "Y entonces vino la llamada. El cliente, contento, como si acabara de hacerme un favor: «¿Ves? Al final todo se arregla. Es que tú eres de los que entienden cómo funciona esto. Si te hubiera corrido prisa, habrías llamado más».",
  "Esa fue la excusa del último día, y es la que se me quedó grabada, por encima de la remesa, del banco, de la firma y del viaje. Porque las otras excusas hablaban de ellos. Esta hablaba de mí: mi paciencia, convertida en la prueba de que no necesitaba el dinero. Había cobrado tarde precisamente por no haber gritado, y encima el mérito era suyo por haber pagado a quien no gritaba. Si llamas poco, no te corre prisa. Si llamas mucho, eres un pesado. En los dos casos, la factura duerme.",
  "No les dije nada. Di las gracias, que es lo que se hace cuando uno quiere seguir trabajando, y colgué. Después miré el calendario de la pared y conté los meses otra vez, por si me había equivocado en la suma. Enero, febrero, marzo, abril. No me había equivocado. El que se había equivocado era yo, al creer que era un proveedor. Era un banco. Un banco sin intereses, sin garantías y con la obligación de dar las gracias cuando le devuelven lo suyo.",
  "Este es un caso, uno solo. Hay otros: el que paga siempre el día después de que le amenaces, el que te paga la mitad para que no puedas quejarte del todo, el que desaparece hasta que necesita otro trabajo. Cada uno con su excusa y con su final. Esos están en el libro, contados desde dentro, sin maquillaje. Porque esto no va de aprender a cobrar. Va de reconocer el momento exacto en el que dejaste de ser autónomo y empezaste a financiar a tu cliente.",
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
          Caso inédito
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-normal leading-tight mb-14">
          La factura de enero
        </h1>
        <div className="space-y-6 text-lg leading-[1.85] text-[#20201E]">
          {PARRAFOS.map((parrafo, i) => (
            <p key={i}>{parrafo}</p>
          ))}
        </div>

        <hr className="border-[#DED7CC] my-14" />

        <div className="bg-[#FCFAF6] border border-[#DED7CC] p-8 space-y-5">
          <p className="text-base md:text-lg leading-relaxed text-[#20201E]">
            Este caso es inédito, pero no es el único: el libro expone los demás, cada uno con su excusa y su final, contados desde dentro por los autónomos que esperan. <em>Cobro cuando me pagan</em>, de José M. Mestres.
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
            Y si te has reconocido, sigue leyendo: <Link href="/lecturas/la-siguiente-frase/" className="underline hover:text-[#713B40]">la escena inédita de <em>No eres antisocial</em></Link> y <Link href="/lecturas/la-tercera-carta/" className="underline hover:text-[#713B40]">la tirada de tres cartas de <em>Cartomancia con la Baraja Española</em></Link> también están en papeldesobra.com.
          </p>
        </div>
      </article>
    </section>
  );
}
