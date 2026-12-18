import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://papeldesobra.com'),
  title: 'Papel de Sobra — Editorial Independiente',
  description: 'Proyecto editorial independiente: libros claros y bien estructurados sobre sociedad, empresa, desarrollo personal, dinero e historia. Catálogo completo con compra en Amazon.',
  alternates: { canonical: 'https://papeldesobra.com/' },
  icons: { icon: '/images/logo-papel-de-sobra.jpeg', apple: '/images/logo-papel-de-sobra.jpeg' },
  openGraph: {
    title: 'Papel de Sobra — Editorial Independiente',
    description: 'Libros para entender el presente. Si un libro no merece tu tiempo, es papel de sobra.',
    type: 'website',
    locale: 'es_ES',
    url: 'https://papeldesobra.com/',
    siteName: 'Papel de Sobra',
    images: [{ url: '/images/logo-papel-de-sobra.jpeg', alt: 'Papel de Sobra — Libros para entender el presente' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Papel de Sobra — Editorial Independiente',
    description: 'Libros para entender el presente. Si un libro no merece tu tiempo, es papel de sobra.',
    images: ['/images/logo-papel-de-sobra.jpeg'],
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
              "description": "Proyecto editorial independiente de libros de sociedad, empresa, desarrollo personal, dinero e historia.",
              "contactPoint": {
                "@type": "ContactPoint",
                "email": "papeldesobra@protonmail.com",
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
