// Proximos lanzamientos: libros aun no publicados de la cola de Papel de
// Sobra. Fechas previstas de subida a KDP (cola acordada con Pepe,
// 23 y 30-12-2026); pueden moverse. Portadas en public/images con los
// nombres exactos de coverImage (las sube Pepe; la conexion de Scarlett
// solo empuja texto). Mientras un JPG no exista, la pagina muestra la
// tarjeta tipografica de reserva, nunca una portada inventada.
// Sin precios ni enlaces de Amazon: aun no existen.

export interface ProximoLanzamiento {
  slug: string;
  title: string;
  subtitle?: string;
  authorName: string;
  category: string;
  description: string;
  plannedDate: string;
  coverImage: string;
}

export const PROXIMOS_LANZAMIENTOS: ProximoLanzamiento[] = [
  {
    slug: 'sales-a-las-siete',
    title: 'Sales a las siete. Tu cabeza, no.',
    authorName: 'Ignacio Villanueva',
    category: 'Desarrollo personal',
    description:
      'Sales de la oficina a tu hora, pero tu cabeza se queda dentro: repasas la reunión en la cama y ensayas la de mañana a las tres de la madrugada. Una guía para profesionales analíticos con el Método Mente Clara, un protocolo diario de quince minutos y un plan de 21 días para cerrar el día de verdad.',
    plannedDate: '11 de enero de 2027',
    coverImage: '/images/sales-a-las-siete.jpg',
  },
  {
    slug: 'somos-una-familia',
    title: 'Somos una familia (y tú pagas la cena)',
    authorName: 'José M. Mestres',
    category: 'Humor',
    description:
      'Antonio, 56 años, es invisible en la oficina y en casa: nadie le escucha, todos le encargan. Hasta que empieza a escribir en secreto, firmado V. Sombra, el libro que deja en evidencia a su jefe Borja y a la gran familia de la empresa. Una novela de humor y venganza servida en frío.',
    plannedDate: '11 de enero de 2027',
    coverImage: '/images/somos-una-familia.jpg',
  },
  {
    slug: 'esa-voz-no-es-tuya',
    title: 'Esa voz no es tuya',
    subtitle:
      '100 ejercicios y un plan de 30 días para desactivar el condicionamiento heredado y recuperar la calma',
    authorName: 'Ignacio Villanueva',
    category: 'Desarrollo personal',
    description:
      'Hay una voz en tu cabeza que juzga, exige y nunca descansa, y no la elegiste tú: la heredaste antes de cumplir siete años. Un taller práctico con 100 ejercicios y un programa de 30 días para desactivarla, sin culpar a tus padres y sin frases de taza.',
    plannedDate: '18 de enero de 2027',
    coverImage: '/images/esa-voz-no-es-tuya.jpg',
  },
  {
    slug: 'el-primer-idiota-que-levanto-la-mano',
    title: 'El primer idiota que levantó la mano',
    subtitle: 'Crónica de cómo todos fingimos que la vida moderna tiene sentido',
    authorName: 'José M. Mestres',
    category: 'Humor y sátira',
    description:
      'Todos fingimos: que el grupo de WhatsApp de la comunidad tiene sentido, que parecer ocupado vale más que estarlo, que nadie más se ha dado cuenta de nada. Dieciocho capítulos de humor y sátira que dicen en voz alta lo que la sala entera estaba pensando.',
    plannedDate: '18 de enero de 2027',
    coverImage: '/images/el-primer-idiota.jpg',
  },
  {
    slug: 'y-ahora-que-somos-tres',
    title: 'Y ahora que somos tres, ¿qué pasa con nosotros?',
    subtitle:
      'Guía paso a paso para proteger vuestro amor durante la llegada del primer hijo',
    authorName: 'Ignacio Villanueva',
    category: 'Pareja y familia',
    description:
      'Todo el mundo pregunta por el bebé. Nadie pregunta por vosotros. Una guía para cuidar la pareja mientras aprendéis a ser padres, desde el nacimiento hasta los dos años del niño, con herramientas breves para días sin tiempo y sin dormir.',
    plannedDate: '25 de enero de 2027',
    coverImage: '/images/y-ahora-que-somos-tres.jpg',
  },
];
