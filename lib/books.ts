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
  format?: string;
  isbn?: string;
  price: number;
  publicationDate?: string;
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
  {
    id: 'ignacio-villanueva',
    name: 'Ignacio Villanueva',
    slug: 'ignacio-villanueva',
    role: 'Autor y Ensayista'
  },
  {
    id: 'jose-m-mestres',
    name: 'José M. Mestres',
    slug: 'jose-m-mestres',
    role: 'Autor e Investigador'
  },
  {
    id: 'teresa-s-usera',
    name: 'Teresa S. Usera',
    slug: 'teresa-s-usera',
    role: 'Autora y Ensayista'
  }
];

export const INITIAL_BOOKS: Book[] = [
  {
    id: 'el-cierre-invisible',
    slug: 'el-cierre-invisible',
    title: 'El cierre invisible',
    subtitle: 'La transformación silenciosa de las democracias contemporáneas',
    authorIds: ['ignacio-villanueva'],
    authorNames: ['Ignacio Villanueva'],
    categories: ['Ensayo', 'Política'],
    description: 'Un análisis lúcido y urgente sobre los mecanismos invisibles que redefinen el poder y la convivencia en el siglo XXI.',
    longDescription: 'Vivimos en sociedades que se proclaman infinitamente abiertas, pero cuyas estructuras de decisión se cierran cada vez más sobre sí mismas. Una obra imprescindible para comprender hacia dónde camina nuestra sociedad.',
    pages: 288,
    format: 'Rústica con solapas',
    isbn: '978-84-94800-11-2',
    price: 21.50,
    publicationDate: '2025',
    coverImage: '/images/el-cierre-invisible.png',
    amazonUrl: 'https://www.amazon.es/dp/B0HW2TN71W',
    featured: true,
    isNew: true
  },
  {
    id: 'cuando-cambia-el-paisaje',
    slug: 'cuando-cambia-el-paisaje',
    title: 'Cuando cambia el paisaje',
    subtitle: 'Estrategia y resiliencia en tiempos de incertidumbre',
    authorIds: ['ignacio-villanueva'],
    authorNames: ['Ignacio Villanueva'],
    categories: ['Ensayo', 'Economía'],
    description: 'Reflexiones sobre cómo anticiparse a los cambios estructurales cuando las reglas del entorno económico y social se transforman.',
    longDescription: 'Cuando las coordenadas tradicionales dejan de ser útiles, la capacidad de lectura del entorno se convierte en la única ventaja competitiva real.',
    pages: 210,
    format: 'Rústica',
    isbn: '978-84-94800-20-1',
    price: 19.00,
    publicationDate: '2024',
    coverImage: '/images/cuando-cambia-el-paisaje.jpg',
    amazonUrl: 'https://www.amazon.es/dp/B0HW2XQ53P',
    isNew: true
  },
  {
    id: 'aqui-ya-no-vive-nadie',
    slug: 'aqui-ya-no-vive-nadie',
    title: 'Aquí ya no vive nadie',
    subtitle: 'Crónica de la transformación urbana y social',
    authorIds: ['jose-m-mestres'],
    authorNames: ['José M. Mestres'],
    categories: ['Narrativa', 'Sociedad'],
    description: 'Una mirada penetrante a la gentrificación, la pérdida de los barrios tradicionales y la mutación de las ciudades modernas.',
    longDescription: 'Las ciudades ya no pertenecen a quienes las habitan, sino a los flujos financieros globales. Este libro documenta la pérdida silenciosa de la vida vecinal.',
    pages: 245,
    format: 'Rústica con solapas',
    isbn: '978-84-94800-21-8',
    price: 20.00,
    publicationDate: '2024',
    coverImage: '/images/aqui-ya-no-vive-nadie.jpg',
    amazonUrl: 'https://www.amazon.es/dp/B0HRZLXM59'
  },
  {
    id: 'te-prometieron-un-futuro',
    slug: 'te-prometieron-un-futuro',
    title: 'Te prometieron un futuro. Te ha tocado otro.',
    subtitle: 'Radiografía de una generación defraudada',
    authorIds: ['jose-m-mestres'],
    authorNames: ['José M. Mestres'],
    categories: ['Ensayo', 'Sociedad'],
    description: 'Un diagnóstico sin concesiones sobre las promesas incumplidas del ascensor social y la precariedad estructural.',
    longDescription: 'A la generación mejor preparada de la historia se le asignó un guion de promesas que el sistema no podía cumplir. Una radiografía lúcida y necesaria.',
    pages: 230,
    format: 'Rústica',
    isbn: '978-84-94800-22-5',
    price: 18.50,
    publicationDate: '2024',
    coverImage: '/images/te-prometieron-un-futuro.png',
    amazonUrl: 'https://www.amazon.es/dp/B0HR26WDXD'
  },
  {
    id: 'cuaderno-de-psicologia-financiera',
    slug: 'cuaderno-de-psicologia-financiera',
    title: 'Cuaderno de psicología financiera',
    subtitle: 'Cómo nos relacionamos con el dinero y el riesgo',
    authorIds: ['ignacio-villanueva'],
    authorNames: ['Ignacio Villanueva'],
    categories: ['Ensayo', 'Economía'],
    description: 'El éxito financiero depende menos de las matemáticas y más del comportamiento humano y el autocontrol.',
    longDescription: 'Las decisiones económicas están atravesadas por sesgos psicológicos, miedos y expectativas inconscientes. Este cuaderno ofrece claves prácticas para entender nuestra relación con el dinero.',
    pages: 180,
    format: 'Rústica',
    isbn: '978-84-94800-23-2',
    price: 17.50,
    publicationDate: '2023',
    coverImage: '/images/cuaderno-de-psicologia-financiera.jpg',
    amazonUrl: 'https://www.amazon.es/dp/B0HV5BG822'
  },
  {
    id: 'curiosidades-que-explican-el-mundo',
    slug: 'curiosidades-que-explican-el-mundo',
    title: 'Curiosidades que explican el mundo',
    subtitle: 'Pequeñas historias de grandes cambios históricos',
    authorIds: ['jose-m-mestres'],
    authorNames: ['José M. Mestres'],
    categories: ['Historia', 'Divulgación'],
    description: 'Un recorrido ameno y riguroso por anécdotas históricas que moldearon la civilización actual de formas insospechadas.',
    longDescription: 'Detrás de los grandes acontecimientos siempre hay detalles cotidianos y decisiones casuales que cambiaron el curso de la historia.',
    pages: 260,
    format: 'Rústica con solapas',
    isbn: '978-84-94800-24-9',
    price: 19.50,
    publicationDate: '2023',
    coverImage: '/images/curiosidades-que-explican-el-mundo.jpeg',
    amazonUrl: 'https://www.amazon.es/dp/B0HRVL69ZX'
  },
  {
    id: 'las-tres-espanas',
    slug: 'las-tres-espanas',
    title: 'Las tres Españas',
    subtitle: 'Claves históricas de una identidad compleja',
    authorIds: ['jose-m-mestres'],
    authorNames: ['José M. Mestres'],
    categories: ['Historia', 'Ensayo'],
    description: 'Una reflexión profunda sobre las corrientes políticas, culturales y sociales que han vertebrado la historia moderna de España.',
    longDescription: 'Comprender las tensiones del presente exige revisar las fracturas y continuidades de nuestra historia colectiva con rigor analítico.',
    pages: 310,
    format: 'Rústica',
    isbn: '978-84-94800-25-6',
    price: 22.00,
    publicationDate: '2023',
    coverImage: '/images/las-tres-espanas.jpeg',
    amazonUrl: 'https://www.amazon.es/dp/B0HR2273D7'
  },
  {
    id: 'cobro-cuando-me-pagan',
    slug: 'cobro-cuando-me-pagan',
    title: 'Cobro cuando me pagan',
    subtitle: 'Gestión de tesorería para autónomos y pymes',
    authorIds: ['jose-m-mestres'],
    authorNames: ['José M. Mestres'],
    categories: ['Economía', 'Empresa'],
    description: 'Guía práctica y realista para proteger la liquidez y evitar los abusos en los plazos de cobro empresariales.',
    longDescription: 'La falta de liquidez es la principal causa de mortalidad en pequeños negocios. Este libro ofrece herramientas legales y de negociación eficaces.',
    pages: 160,
    format: 'Rústica',
    isbn: '978-84-94800-26-3',
    price: 16.00,
    publicationDate: '2022',
    coverImage: '/images/cobro-cuando-me-pagan.jpg',
    amazonUrl: 'https://www.amazon.es/dp/B0HSP83F38'
  },
  {
    id: 'cobro-como-me-pagan',
    slug: 'cobro-como-me-pagan',
    title: 'Cobro como me pagan',
    subtitle: 'Estrategias avanzadas de cobro y negociación comercial',
    authorIds: ['jose-m-mestres'],
    authorNames: ['José M. Mestres'],
    categories: ['Economía', 'Empresa'],
    description: 'Segunda parte de la guía de tesorería, enfocada en optimizar flujos de caja y condiciones de cobro B2B.',
    longDescription: 'Estrategias avanzadas para asegurar la salud financiera de autónomos y pymes en entornos comerciales complejos.',
    pages: 175,
    format: 'Rústica',
    isbn: '978-84-94800-27-0',
    price: 16.50,
    publicationDate: '2022',
    coverImage: '/images/cobro-como-me-pagan.jpg',
    amazonUrl: 'https://www.amazon.es/dp/B0HSPVZQ65'
  },
  {
    id: 'guia-de-viaje-historico-inquisicion',
    slug: 'guia-de-viaje-historico-inquisicion',
    title: 'Guía de viaje histórico: la Inquisición en España',
    subtitle: 'Rutas, mitos y realidades por los escenarios del tribunal',
    authorIds: ['jose-m-mestres'],
    authorNames: ['José M. Mestres'],
    categories: ['Historia', 'Divulgación'],
    description: 'Un itinerario fascinante a través de los enclaves, procesos y mitos que rodearon a la Inquisición española.',
    longDescription: 'Una guía rigurosa que combina el ensayo histórico con propuestas de viaje cultural por las ciudades con mayor huella inquisitorial.',
    pages: 290,
    format: 'Rústica con solapas e ilustraciones',
    isbn: '978-84-94800-28-7',
    price: 21.00,
    publicationDate: '2022',
    coverImage: '/images/guia-de-viaje-historico-inquisicion.jpg',
    amazonUrl: 'https://www.amazon.es/dp/B0H7X247TC'
  },
  {
    id: 'el-tarot-no-muerde',
    slug: 'el-tarot-no-muerde',
    title: 'El tarot no muerde',
    subtitle: 'Una mirada lúcida y contemporánea al simbolismo arcano',
    authorIds: ['teresa-s-usera'],
    authorNames: ['Teresa S. Usera'],
    categories: ['Ensayo', 'Pensamiento'],
    description: 'Despojando al tarot de supersticiones y dogmas, este libro lo aborda como una herramienta de autoconocimiento y arquetipos visuales.',
    longDescription: 'Lejos de la ouija y el ocultismo de pacotilla, el tarot es un repertorio extraordinario de la psicología humana y el imaginario colectivo.',
    pages: 200,
    format: 'Rústica',
    isbn: '978-84-94800-29-4',
    price: 18.00,
    publicationDate: '2021',
    coverImage: '/images/el-tarot-no-muerde.jpg',
    amazonUrl: 'https://www.amazon.es/dp/B0HV9XW6VN'
  },
  {
    id: 'el-sillon-de-la-calma',
    slug: 'el-sillon-de-la-calma',
    title: 'El sillón de la calma',
    subtitle: 'Ejercicios de resistencia contra la prisa cotidiana',
    authorIds: ['ignacio-villanueva'],
    authorNames: ['Ignacio Villanueva'],
    categories: ['Ensayo', 'Sociedad'],
    description: 'Breves ensayos sobre la necesidad urgente de desacelerar, recuperar la atención y habitar el presente sin culpa.',
    longDescription: 'En un mundo que premia el agotamiento como medalla de honor, este libro reivindica el derecho soberano a la pausa y al sosiego reflexivo.',
    pages: 195,
    format: 'Rústica con solapas',
    isbn: '978-84-94800-30-0',
    price: 17.00,
    publicationDate: '2021',
    coverImage: '/images/el-sillon-de-la-calma.png',
    amazonUrl: 'https://www.amazon.es/dp/B0HTFH3XDL'
  }
];

export const ALL_CATEGORIES = ['Todos', 'Ensayo', 'Narrativa', 'Historia', 'Economía', 'Sociedad', 'Divulgación', 'Pensamiento'];

export function getStoredBooks(): Book[] {
  if (typeof window === 'undefined') return INITIAL_BOOKS;
  try {
    localStorage.removeItem('papel_de_sobra_books');
  } catch (e) {
    console.error(e);
  }
  return INITIAL_BOOKS;
}

export function saveStoredBooks(books: Book[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('papel_de_sobra_books', JSON.stringify(books));
  } catch (e) {
    console.error(e);
  }
}

export function getStoredAuthors(): Author[] {
  if (typeof window === 'undefined') return INITIAL_AUTHORS;
  try {
    const saved = localStorage.getItem('papel_de_sobra_authors');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.error(e);
  }
  return INITIAL_AUTHORS;
}

export function saveStoredAuthors(authors: Author[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem('papel_de_sobra_authors', JSON.stringify(authors));
  } catch (e) {
    console.error(e);
  }
}
