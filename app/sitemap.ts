import type { MetadataRoute } from 'next';
import { INITIAL_BOOKS } from '@/lib/books';
import { LECTURAS } from '@/lib/lecturas';

export const dynamic = 'force-static';

const SITE_URL = 'https://papeldesobra.com';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: 'weekly', priority: 1 },
    ...INITIAL_BOOKS.map((book) => ({
      url: `${SITE_URL}/libros/${book.slug}/`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    { url: `${SITE_URL}/lecturas/`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/proximos-lanzamientos/`, changeFrequency: 'weekly', priority: 0.9 },
    ...LECTURAS.map((lectura) => ({
      url: `${SITE_URL}/lecturas/${lectura.slug}/`,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    { url: `${SITE_URL}/tarot/`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_URL}/habitos/`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_URL}/bateria/`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_URL}/metodo/`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_URL}/battery/`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_URL}/habits/`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_URL}/voz/`, changeFrequency: 'monthly', priority: 0.5 },
  ];
}
