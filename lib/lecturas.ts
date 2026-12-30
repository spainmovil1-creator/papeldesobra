// Lecturas: capitulos ineditos y escenas nuevas que la web regala sin
// registro. Cada pieza enlaza con su libro; el libro aparece despues del
// remate, nunca antes. Sin datos inventados. Orden: la mas reciente primero.

export interface Lectura {
  slug: string;
  title: string;
  kicker: string;
  bookSlug: string;
  bookTitle: string;
  authorName: string;
  amazonUrl: string;
  description: string;
}

export const LECTURAS: Lectura[] = [
  {
    slug: 'la-carta',
    title: 'La carta',
    kicker: 'Escena inédita',
    bookSlug: 'aqui-ya-no-vive-nadie',
    bookTitle: 'Aquí ya no vive nadie',
    authorName: 'José M. Mestres',
    amazonUrl:
      'https://www.amazon.es/dp/B0HRZLXM59?maas=maas_adg_A3F67E6A94E0FD3499BD28C370989F4C_afap_abs&ref_=aa_maas&tag=maas',
    description:
      'A mi vecina le han subido el alquiler un cuarenta por ciento. Tiene ochenta años y lleva cincuenta en el piso. Ayer bajó al portal con una carta en la mano y me pidió que la acompañara. Una escena inédita de Aquí ya no vive nadie.',
  },
  {
    slug: 'domingo-once-de-la-noche',
    title: 'Domingo, once de la noche',
    kicker: 'Escena inédita',
    bookSlug: 'vete-a-freir-esparragos',
    bookTitle: 'Vete a freír espárragos (con copia a Dirección)',
    authorName: 'José M. Mestres',
    amazonUrl:
      'https://www.amazon.es/dp/B0HX45ZFFS?maas=maas_adg_3A46BEE1373ABB2EC29EAB714BBBF629_afap_abs&ref_=aa_maas&tag=maas',
    description:
      'Tu jefe te escribe el domingo a las once de la noche. No es urgencia: es costumbre. Contesté una sola línea y el lunes no me miró a la cara. Una escena inédita de Vete a freír espárragos (con copia a Dirección).',
  },
  {
    slug: 'la-colecta',
    title: 'La colecta',
    kicker: 'Escena inédita',
    bookSlug: 'no-me-he-vuelto-borde',
    bookTitle: 'No me he vuelto borde: antes era gratis',
    authorName: 'T. S. Usera',
    amazonUrl:
      'https://www.amazon.es/dp/B0HX48HYCM?maas=maas_adg_B1A521477713AD55A30613C71B20CCD_afap_abs&ref_=aa_maas&tag=maas',
    description:
      'En la oficina soy la que organiza los cumpleaños, la colecta y la cesta de Navidad. Nadie me lo pidió. Nadie me lo agradece. Ayer escribieron mi nombre otra vez en el grupo del trabajo y contesté una sola frase. Una escena inédita de Marta, la protagonista de No me he vuelto borde: antes era gratis.',
  },
  {
    slug: 'cuatro-minutos',
    title: 'Cuatro minutos',
    kicker: 'Escena inédita',
    bookSlug: 'te-prometieron-un-futuro',
    bookTitle: 'Te prometieron un futuro. Te ha tocado otro.',
    authorName: 'José M. Mestres',
    amazonUrl:
      'https://www.amazon.es/dp/B0HR26WDXD?maas=maas_adg_812D1269C0D37953A1B34F51BDF5AE61_afap_abs&ref_=aa_maas&tag=maas',
    description:
      'Mi primera entrevista duró cuatro minutos. No me preguntaron qué sabía hacer: me pidieron disponibilidad total, tardes y algún sábado «cuando haga falta». Hice una sola pregunta y no me contrataron. Una escena inédita de Te prometieron un futuro. Te ha tocado otro.',
  },
  {
    slug: 'la-factura-de-enero',
    title: 'La factura de enero',
    kicker: 'Caso inédito',
    bookSlug: 'cobro-cuando-me-pagan',
    bookTitle: 'Cobro cuando me pagan',
    authorName: 'José M. Mestres',
    amazonUrl: 'https://www.amazon.es/dp/B0HSP83F38?maas=maas_adg_14389B372F3295D22083450AEFB0DD0E_afap_abs&ref_=aa_maas&tag=maas',
    description:
      'Trabajo hecho en enero, factura en febrero y cobro en abril. Las excusas, semana a semana, y la del último día, que es la que se te queda grabada. Un caso inédito de Cobro cuando me pagan.',
  },
  {
    slug: 'la-siguiente-frase',
    title: 'La siguiente frase',
    kicker: 'Escena inédita',
    bookSlug: 'no-eres-antisocial',
    bookTitle: 'No eres antisocial: se te acaba la batería',
    authorName: 'Ignacio Villanueva',
    amazonUrl:
      'https://www.amazon.es/dp/B0HY3NV4TP?maas=maas_adg_897708E0795248ED182B8458509A02C5_afap_abs&ref_=aa_maas&tag=maas',
    description:
      'Un desconocido te pregunta a qué te dedicas y la conversación muere en tu respuesta. La frase que la revive, con dos variantes para jefes y para quien acapara. Una escena inédita de No eres antisocial.',
  },
  {
    slug: 'la-tercera-carta',
    title: 'La tercera carta',
    kicker: 'Tirada inédita',
    bookSlug: 'cartomancia-baraja-espanola',
    bookTitle: 'Cartomancia con la Baraja Española',
    authorName: 'Teresa S. Usera',
    amazonUrl:
      'https://www.amazon.es/dp/B0HY3C8P7P?maas=maas_adg_0B11AECFFD5398903B80CF146B93D835_afap_abs&ref_=aa_maas&tag=maas',
    description:
      'Tres cartas sobre el tapete por una pregunta de trabajo. La tercera no era la que esperaba. Una tirada completa, paso a paso, de Cartomancia con la Baraja Española.',
  },
  {
    slug: 'la-ronda-de-las-once',
    title: 'La ronda de las once',
    kicker: 'Escena inédita',
    bookSlug: 'aqui-ya-no-vive-nadie',
    bookTitle: 'Aquí ya no vive nadie',
    authorName: 'José M. Mestres',
    amazonUrl:
      'https://www.amazon.es/dp/B0HRZLXM59?maas=maas_adg_A3F67E6A94E0FD3499BD28C370989F4C_afap_abs&ref_=aa_maas&tag=maas',
    description:
      'Veinticinco llaves en una caja, veinticinco pisos y seis que no existen para el Gobierno. Una escena inédita de Curro, el hombre de las cajas de llaves de Aquí ya no vive nadie.',
  },
  {
    slug: 'el-acta-que-no-firme',
    title: 'El acta que no firmé',
    kicker: 'Escena inédita',
    bookSlug: 'vete-a-freir-esparragos',
    bookTitle: 'Vete a freír espárragos (con copia a Dirección)',
    authorName: 'José M. Mestres',
    amazonUrl:
      'https://www.amazon.es/dp/B0HX45ZFFS?maas=maas_adg_3A46BEE1373ABB2EC29EAB714BBBF629_afap_abs&ref_=aa_maas&tag=maas',
    description:
      'Tu jefe no quiere tu opinión: quiere tu firma debajo de la suya. Una escena inédita de oficina de Vete a freír espárragos (con copia a Dirección).',
  },
  {
    slug: 'el-domingo-que-me-sente-a-la-mesa',
    title: 'El domingo que me senté a la mesa',
    kicker: 'Capítulo inédito',
    bookSlug: 'no-me-he-vuelto-borde',
    bookTitle: 'No me he vuelto borde: antes era gratis',
    authorName: 'T. S. Usera',
    amazonUrl:
      'https://www.amazon.es/dp/B0HX48HYCM?maas=maas_adg_B1A521477713AD55A30613C71B20CCD_afap_abs&ref_=aa_maas&tag=maas',
    description:
      'Catorce mensajes en el grupo familiar y una sola frase por respuesta. Un capítulo inédito de Marta, la protagonista de No me he vuelto borde: antes era gratis.',
  },
];
