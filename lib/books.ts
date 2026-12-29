// Catalogo real de Papel de Sobra. Fuente: web publicada papeldesobra.com
// (paquete estatico verificado el 17-12-2026). Sin ISBN ni precios: no
// estan verificados y no se inventan. Paginas solo donde la web actual
// las publica. La gestion del catalogo se hace editando este archivo en
// el repo, nunca desde el navegador del visitante.

export interface Book {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  authorIds: string[];
  authorNames: string[];
  categories: string[];
  description: string;
  longDescription?: string;
  pages?: number;
  // Opcionales y sin uso en el catalogo: no se publican sin verificar.
  isbn?: string;
  price?: number;
  format?: string;
  coverImage: string;
  amazonUrl: string;
  featured?: boolean;
  isNew?: boolean;
}

export interface Author {
  id: string;
  name: string;
  slug: string;
  bio?: string;
  photo?: string;
  role?: string;
}

export const INITIAL_AUTHORS: Author[] = [
  { id: 'jose-m-mestres', name: 'José M. Mestres', slug: 'jose-m-mestres', role: 'Autor' },
  { id: 'ignacio-villanueva', name: 'Ignacio Villanueva', slug: 'ignacio-villanueva', role: 'Autor' },
  { id: 'teresa-s-usera', name: 'Teresa S. Usera', slug: 'teresa-s-usera', role: 'Autora' },
  { id: 't-s-usera', name: 'T. S. Usera', slug: 't-s-usera', role: 'Autora' },
];

export const INITIAL_BOOKS: Book[] = [
  {
    id: 'cartomancia-baraja-espanola', slug: 'cartomancia-baraja-espanola',
    title: 'Cartomancia con la Baraja Española',
    subtitle: 'Método completo de cartomancia: 48 cartas, cerca de 200 combinaciones, 15 tiradas y ejercicios prácticos',
    authorIds: ['teresa-s-usera'], authorNames: ['Teresa S. Usera'],
    categories: ['Guías prácticas'],
    description: 'Aprende a leer la baraja española desde cero: las 48 cartas, cerca de 200 combinaciones y 15 tiradas paso a paso.',
    longDescription: 'Método completo de cartomancia con la baraja española de 48 cartas: historia y método, el significado de cada carta, cerca de 200 combinaciones, 15 tiradas explicadas paso a paso, tiempos y respuesta de sí o no, resolución de problemas, ejercicios prácticos y plantillas para llevar tu diario de lecturas. Para aprender desde cero, sin memorizar a ciegas.',
    pages: 278, format: 'ebook, tapa blanda y tapa dura',
    // Portada pendiente de subir al repo (binario): public/images/cartomancia-baraja-espanola.jpg
    coverImage: '/images/cartomancia-baraja-espanola.jpg',
    amazonUrl: 'https://www.amazon.es/dp/B0HY3C8P7P',
    isNew: true,
  },
  {
    id: 'no-eres-antisocial', slug: 'no-eres-antisocial',
    title: 'No eres antisocial: se te acaba la batería',
    subtitle: 'Networking para introvertidos: 100 guiones y un plan de 21 días sin fingir extroversión',
    authorIds: ['ignacio-villanueva'], authorNames: ['Ignacio Villanueva'],
    categories: ['Desarrollo personal', 'Empresa y ventas'],
    description: 'Llegas al evento con la batería al 20 %. Y aun así tienes que hablar. 100 guiones literales para conversar sin fingir extroversión.',
    longDescription: 'No eres antisocial. Eres un profesional introvertido al que las conversaciones informales le cuestan el doble: no por falta de ideas, sino por falta de guion. Este libro no te pide que finjas ser extrovertido: te da el método PREPARA para preparar, entrar, conversar y cerrar sin improvisar a ciegas, 100 guiones literales en 10 escenas, soluciones para situaciones difíciles y un plan de acción de 21 días con presupuesto de energía social. Incluye material descargable e imprimible desde el código QR del interior.',
    pages: 200, format: 'ebook y tapa blanda',
    // Portada pendiente de subir al repo (binario): public/images/no-eres-antisocial.jpg
    coverImage: '/images/no-eres-antisocial.jpg',
    amazonUrl: 'https://www.amazon.es/dp/B0HY3NV4TP',
    isNew: true,
  },
  {
    id: 'vete-a-freir-esparragos', slug: 'vete-a-freir-esparragos',
    title: 'Vete a freír espárragos (con copia a Dirección)',
    subtitle: 'Manual de defensa personal corporativa para decir «no» con una sonrisa, esquivar marrones ajenos y salir a tu hora sin pisar Recursos Humanos',
    authorIds: ['jose-m-mestres'], authorNames: ['José M. Mestres'],
    categories: ['Humor', 'Empresa y ventas'],
    description: 'Guiones literales, palabra por palabra, para decir «no» en la oficina con una sonrisa y salir a tu hora.',
    longDescription: 'Esto no es un libro de autoayuda para que respires hondo y perdones a tu jefe. Es un manual de defensa personal corporativa: guiones literales, palabra por palabra, para decir «no» con una prosa tan impecablemente educada que la otra persona no sepa si darte las gracias o pedirte perdón, mientras tú te vas a casa a tu hora. Emboscadas de pasillo, reuniones zombi, correos de viernes a las 17:58 con el jefe en copia y la liga mayor del «aquí somos una familia»: cada situación viene con el cebo que te van a soltar, la respuesta exacta que puedes dar, por qué funciona y la regla para que no te vuelva a pasar.',
    pages: 188, format: 'ebook y tapa blanda',
    // Portada pendiente de subir al repo (binario): public/images/vete-a-freir-esparragos.jpg
    coverImage: '/images/vete-a-freir-esparragos.jpg',
    amazonUrl: 'https://www.amazon.es/dp/B0HX45ZFFS',
    isNew: true,
  },
  {
    id: 'no-me-he-vuelto-borde', slug: 'no-me-he-vuelto-borde',
    title: 'No me he vuelto borde: antes era gratis',
    subtitle: 'Una novela sobre la carga mental, el pasillo de congelados y el placer de caer mal',
    authorIds: ['t-s-usera'], authorNames: ['T. S. Usera'],
    categories: ['Ficción', 'Humor'],
    description: 'Marta no se ha vuelto borde. Ha dejado de ser gratis.',
    longDescription: 'Jueves, 19:20. Marta, 42 años, llora en silencio frente al pasillo de congelados con una bolsa de guisantes en la frente. No quedan croquetas sin gluten. Y ese es solo el último plato que lleva meses sosteniendo en el aire. En casa es la memoria, la agenda y el servicio técnico. En la oficina, la que absorbe los informes ajenos. Con su madre, la diplomática. En el grupo de WhatsApp de 3ºB, la que siempre puede. Hasta que un día decide soltar las manos. Una comedia sobre la carga mental y sobre lo que pasa cuando la que lo sostiene todo empieza a decir que no.',
    pages: 166, format: 'ebook y tapa blanda',
    // Portada pendiente de subir al repo (binario): public/images/no-me-he-vuelto-borde.jpg
    coverImage: '/images/no-me-he-vuelto-borde.jpg',
    amazonUrl: 'https://www.amazon.es/dp/B0HX48HYCM',
    isNew: true,
  },
  {
    id: 'el-cierre-invisible', slug: 'el-cierre-invisible',
    title: 'El cierre invisible',
    subtitle: 'Domina la comunicación no consciente para leer a las personas, influir en ellas y cerrar acuerdos difíciles sin perder tu autenticidad',
    authorIds: ['ignacio-villanueva'], authorNames: ['Ignacio Villanueva'],
    categories: ['Empresa y ventas'],
    description: 'La mayoría de las ventas no se pierden por un mal producto. Se pierden en los minutos invisibles de la reunión.',
    longDescription: 'La mayoría de las ventas no se pierden por un mal producto ni por un precio imposible. Se pierden en los minutos invisibles de la reunión: en un tono de voz que se vuelve defensivo, en una postura que se cierra, en una señal de duda que nadie quiso ver. El cierre invisible te enseña a trabajar en ese plano: a leer a las personas antes de hablar, a influir sin presionar y a cerrar acuerdos difíciles sin perder tu autenticidad ni tu reputación. Trece capítulos ordenados en el Método C.I.E.R.R.A., seis casos prácticos de cierre de principio a fin y un cuaderno de ejercicios con autoevaluación.',
    pages: 263, format: 'ebook y tapa blanda',
    coverImage: '/images/el-cierre-invisible.png',
    amazonUrl: 'https://www.amazon.es/dp/B0HW2TN71W',
    featured: true, isNew: true,
  },
  {
    id: 'cuando-cambia-el-paisaje', slug: 'cuando-cambia-el-paisaje',
    title: 'Cuando cambia el paisaje',
    subtitle: 'Las lecciones de Nelson Mandela para afrontar los cambios, recuperar el rumbo y avanzar sin perder tu identidad',
    authorIds: ['ignacio-villanueva'], authorNames: ['Ignacio Villanueva'],
    categories: ['Desarrollo personal'],
    description: 'Hay lunes en los que despiertas y el suelo se ha movido: un despido, una reestructuración, un cambio que nadie eligió.',
    longDescription: 'Cuando cambia el paisaje convierte la paradoja de Nelson Mandela en un método práctico para tu propio cambio. Como el camaleón, aprenderás a mudar de piel sin perder tu color de fondo a través de cinco mudas: Raíz, Mirada, Estrategia, Salto y Piel nueva. Incluye autoevaluación inicial, un plan completo de 30 días y plantillas listas para usar. No es un libro para leer tumbado: se lee con un bolígrafo en la mano.',
    pages: 288, format: 'ebook y tapa blanda',
    coverImage: '/images/cuando-cambia-el-paisaje.jpg',
    amazonUrl: 'https://www.amazon.es/dp/B0HW2XQ53P',
    isNew: true,
  },
  {
    id: 'aqui-ya-no-vive-nadie', slug: 'aqui-ya-no-vive-nadie',
    title: 'Aquí ya no vive nadie',
    subtitle: 'La ciudad se llena de turistas mientras sus vecinos desaparecen',
    authorIds: ['jose-m-mestres'], authorNames: ['José M. Mestres'],
    categories: ['Sociedad y actualidad'],
    description: 'Pisos turísticos, cajas de llaves en cada portal y barrios que se quedan sin vecinos.',
    longDescription: 'Los alquileres turísticos están llenando las ciudades españolas mientras los vecinos de toda la vida desaparecen. Aquí ya no vive nadie recorre esa transformación calle a calle: las maletas que ruedan de madrugada, las cajas de llaves en los portales, los barrios que cambian de piel temporada tras temporada y la pregunta que queda flotando en cada escalera: ¿de quién es la ciudad?',
    format: 'ebook y tapa blanda',
    coverImage: '/images/aqui-ya-no-vive-nadie.jpg',
    amazonUrl: 'https://www.amazon.es/dp/B0HRZLXM59',
  },
  {
    id: 'te-prometieron-un-futuro', slug: 'te-prometieron-un-futuro',
    title: 'Te prometieron un futuro. Te ha tocado otro.',
    subtitle: 'Inteligencia artificial, trabajo, dinero y vida real: cómo construir tu camino en un mundo que ha cambiado las reglas',
    authorIds: ['jose-m-mestres'], authorNames: ['José M. Mestres'],
    categories: ['Sociedad y actualidad', 'Desarrollo personal'],
    description: 'Estudiaste, trabajaste, hiciste lo que te dijeron. Y el futuro que te prometieron no llegó.',
    longDescription: 'Te prometieron un futuro: estudiar, encontrar un trabajo estable, comprar una casa. Te ha tocado otro: inteligencia artificial que reescribe los oficios, empleos que se vuelven precarios y un dinero que ya no rinde como antes. Este libro mira ese cambio de reglas de frente y se pregunta cómo construir estabilidad y un camino propio cuando el mapa que te dieron ya no sirve.',
    pages: 107, format: 'ebook y tapa blanda',
    // Portada pendiente de subir al repo (binario): ver ESTADO.md.
    coverImage: '/images/te-prometieron-un-futuro.png',
    amazonUrl: 'https://www.amazon.es/dp/B0HR26WDXD?maas=maas_adg_812D1269C0D37953A1B34F51BDF5AE61_afap_abs&ref_=aa_maas&tag=maas',
  },
  {
    id: 'cuaderno-de-psicologia-financiera', slug: 'cuaderno-de-psicologia-financiera',
    title: 'Cuaderno de psicología financiera',
    subtitle: 'Reprograma tu mentalidad económica sin experiencia, con test y diagnósticos impresos',
    authorIds: ['ignacio-villanueva'], authorNames: ['Ignacio Villanueva'],
    categories: ['Dinero', 'Desarrollo personal'],
    description: 'El dinero no es el problema. Es tu relación con él.',
    longDescription: 'Sabes que conviene gastar menos de lo que ingresas. Sabes que la tarjeta hay que liquidarla cuanto antes. Y aun así, a final de mes, la historia se repite. Este cuaderno trabaja la parte invisible: los guiones heredados, la mentalidad de escasez y los impulsos que deciden por ti cuando estás cansado. Sin teoría complicada y sin experiencia previa: test, diagnósticos y ejercicios impresos para rellenar a mano, página a página.',
    pages: 142, format: 'ebook y tapa blanda',
    coverImage: '/images/cuaderno-de-psicologia-financiera.jpg',
    amazonUrl: 'https://www.amazon.es/dp/B0HV5BG822',
  },
  {
    id: 'curiosidades-que-explican-el-mundo', slug: 'curiosidades-que-explican-el-mundo',
    title: 'Curiosidades que explican el mundo',
    subtitle: 'Más de 400 datos para entender por qué vivimos exactamente como vivimos',
    authorIds: ['jose-m-mestres'], authorNames: ['José M. Mestres'],
    categories: ['Curiosidades'],
    description: 'Casi nada de lo que haces es natural: alguien lo decidió un día.',
    longDescription: 'En muchos ascensores el botón de cerrar puerta está desconectado: te lo dejaron para darte sensación de control. Como ese botón es casi todo lo cotidiano: el horario, el carrito de la compra, el anillo en el dedo o el «salud» al estornudar. Alguien lo decidió un día. Curiosidades que explican el mundo reúne 420 datos con moraleja en 14 capítulos para entender por qué vivimos exactamente como vivimos.',
    pages: 142, format: 'ebook y tapa blanda',
    coverImage: '/images/curiosidades-que-explican-el-mundo.jpeg',
    amazonUrl: 'https://www.amazon.es/dp/B0HRVL69ZX',
  },
  {
    id: 'las-tres-espanas', slug: 'las-tres-espanas',
    title: 'Las tres Españas',
    subtitle: 'Boomers, millennials y Generación Z llevan medio siglo repartiéndose la vivienda, las herencias y las pensiones',
    authorIds: ['jose-m-mestres'], authorNames: ['José M. Mestres'],
    categories: ['Sociedad y actualidad'],
    description: 'Tres generaciones, un mismo país y una vivienda que no alcanza para todas.',
    longDescription: 'Boomers, millennials y Generación Z llevan medio siglo repartiéndose la vivienda, las herencias y las pensiones en España. Las tres Españas mira ese reparto generacional de frente: quién compró, quién espera heredar y quién llega cuando ya no queda sitio.',
    format: 'ebook y tapa blanda',
    coverImage: '/images/las-tres-espanas.jpeg',
    amazonUrl: 'https://www.amazon.es/dp/B0HR2273D7',
  },
  {
    id: 'cobro-cuando-me-pagan', slug: 'cobro-cuando-me-pagan',
    title: 'Cobro cuando me pagan',
    subtitle: 'La espera del dinero: los autónomos de España, contados desde dentro (Tomo I)',
    authorIds: ['jose-m-mestres'], authorNames: ['José M. Mestres'],
    categories: ['Empresa y ventas'],
    description: 'Trabajas hoy, facturas hoy y cobras cuando te pagan. Si te pagan.',
    longDescription: 'Primer tomo de la serie sobre los autónomos de España contados desde dentro: la espera del dinero, las facturas que duermen en cajones ajenos y lo que significa cobrar cuando te pagan.',
    format: 'ebook y tapa blanda',
    coverImage: '/images/cobro-cuando-me-pagan.jpg',
    amazonUrl: 'https://www.amazon.es/dp/B0HSP83F38',
  },
  {
    id: 'cobro-como-me-pagan', slug: 'cobro-como-me-pagan',
    title: 'Cobro como me pagan',
    subtitle: 'El instante del cobro: los autónomos de España, contados desde dentro (Tomo II)',
    authorIds: ['jose-m-mestres'], authorNames: ['José M. Mestres'],
    categories: ['Empresa y ventas'],
    description: 'El instante del cobro también tiene sus reglas, y no las pones tú.',
    longDescription: 'Segundo tomo de la serie sobre los autónomos de España contados desde dentro: el instante del cobro, cómo te pagan, cuánto te pagan y lo que queda después de que el dinero por fin llega.',
    format: 'ebook y tapa blanda',
    coverImage: '/images/cobro-como-me-pagan.jpg',
    amazonUrl: 'https://www.amazon.es/dp/B0HSPVZQ65',
  },
  {
    id: 'guia-de-viaje-historico-la-inquisicion-en-espana', slug: 'guia-de-viaje-historico-la-inquisicion-en-espana',
    title: 'Guía de viaje histórico: la Inquisición en España',
    subtitle: 'Recorre los escenarios del Santo Oficio: 15 rutas a pie por 10 ciudades españolas',
    authorIds: ['jose-m-mestres'], authorNames: ['José M. Mestres'],
    categories: ['Historia y viajes'],
    description: 'Quince rutas a pie por los escenarios del Santo Oficio en diez ciudades españolas.',
    longDescription: 'Una guía de viaje histórico para recorrer los escenarios del Santo Oficio en España: 15 rutas a pie por 10 ciudades, con itinerarios de visita con mapas, coordenadas y fichas prácticas, y casos reales documentados en cada destino.',
    format: 'ebook y tapa blanda',
    coverImage: '/images/guia-de-viaje-historico-inquisicion.jpg',
    amazonUrl: 'https://www.amazon.es/dp/B0H7X247TC',
  },
  {
    id: 'el-tarot-no-muerde', slug: 'el-tarot-no-muerde',
    title: 'El tarot no muerde',
    subtitle: 'Aprende a leer las cartas sin miedo, sin memorizar significados y con tu propia intuición',
    authorIds: ['teresa-s-usera'], authorNames: ['Teresa S. Usera'],
    categories: ['Guías prácticas'],
    description: 'Leer el tarot sin miedo y sin memorizar significados: con tu propia intuición.',
    longDescription: 'El tarot no muerde es una guía para aprender a leer las cartas sin miedo, sin memorizar significados y con tu propia intuición, paso a paso y sin solemnidad.',
    format: 'ebook y tapa blanda',
    coverImage: '/images/el-tarot-no-muerde.jpg',
    amazonUrl: 'https://www.amazon.es/dp/B0HV9XW6VN',
  },
  {
    id: 'el-sillon-de-la-calma', slug: 'el-sillon-de-la-calma',
    title: 'El sillón de la calma',
    subtitle: '30 días para calmar la mente, aliviar la tensión y recuperar el bienestar sin posturas difíciles',
    authorIds: ['ignacio-villanueva'], authorNames: ['Ignacio Villanueva'],
    categories: ['Desarrollo personal'],
    description: 'Treinta días para calmar la mente sin posturas difíciles, desde el sillón.',
    longDescription: 'El sillón de la calma propone 30 días para calmar la mente, aliviar la tensión y recuperar el bienestar sin posturas difíciles. Pensado para personas mayores y para quienes las acompañan.',
    format: 'ebook y tapa blanda',
    // Portada pendiente de subir al repo (binario): la actual
    // el-sillon-de-la-calma.png es una copia de la de El cierre invisible.
    coverImage: '/images/El%20sill%C3%B3n%20de%20la%20calmasimplechatgpt.jpg',
    amazonUrl: 'https://www.amazon.es/dp/B0HTFH3XDL',
  },
];

export const ALL_CATEGORIES = [
  'Todos',
  'Sociedad y actualidad',
  'Empresa y ventas',
  'Desarrollo personal',
  'Dinero',
  'Curiosidades',
  'Historia y viajes',
  'Guías prácticas',
  'Humor',
  'Ficción',
];

// Sin almacenamiento en el navegador: el catalogo vive en este archivo.
export function getStoredBooks(): Book[] {
  return INITIAL_BOOKS;
}

export function getStoredAuthors(): Author[] {
  return INITIAL_AUTHORS;
}

// Compatibilidad con el antiguo AdminModal (ya no se usa en la web):
// guardar desde el navegador no publica nada, asi que no hace nada.
export function saveStoredBooks(_books: Book[]): void {}
export function saveStoredAuthors(_authors: Author[]): void {}
