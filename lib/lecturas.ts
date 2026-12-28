// Lecturas: capitulos ineditos y escenas nuevas que la web regala sin
// registro. Cada pieza enlaza con su libro; el libro aparece despues del
// remate, nunca antes. Sin datos inventados.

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
    slug: 'el-domingo-que-me-sente-a-la-mesa',
    title: 'El domingo que me senté a la mesa',
    kicker: 'Capítulo inédito',
    bookSlug: 'no-me-he-vuelto-borde',
    bookTitle: 'No me he vuelto borde: antes era gratis',
    authorName: 'T. S. Usera',
    amazonUrl: 'https://www.amazon.es/dp/B0HX48HYCM',
    description:
      'Catorce mensajes en el grupo familiar y una sola frase por respuesta. Un capítulo inédito de Marta, la protagonista de No me he vuelto borde: antes era gratis.',
  },
];
