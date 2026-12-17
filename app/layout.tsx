import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Papel de Sobra — Editorial Independiente',
  description: 'Publicamos libros que explican, cuestionan y acompañan. Obras con ideas propias, escritas para lectores que buscan algo más que pasar páginas.',
  openGraph: {
    title: 'Papel de Sobra — Editorial Independiente',
    description: 'Publicamos libros que explican, cuestionan y acompañan. Obras con ideas propias.',
    type: 'website',
    locale: 'es_ES',
    url: 'https://papeldesobra.com',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Papel de Sobra — Editorial Independiente',
    description: 'Publicamos libros que explican, cuestionan y acompañan. Obras con ideas propias.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,600&family=DM+Sans:ital,opsz,wght@0,9..40,300..800;1,9..40,300..800&display=swap"
          rel="stylesheet"
        />
        {/* Structured data for PublishingHouse / Books */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Papel de Sobra",
              "url": "https://papeldesobra.com",
              "logo": "https://papeldesobra.com/logo.png",
              "description": "Editorial independiente de ensayo, narrativa y pensamiento contemporáneo.",
              "contactPoint": {
                "@type": "ContactPoint",
                "email": "contacto@papeldesobra.com",
                "contactType": "editorial"
              }
            })
          }}
        />
      </head>
      <body className="bg-[#F5F1E9] text-[#20201E] antialiased selection:bg-[#713B40] selection:text-[#FCFAF6]">
        {children}
      </body>
    </html>
  );
}
