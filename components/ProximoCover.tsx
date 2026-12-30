'use client';

import { useState } from 'react';

// Portada de un proximo lanzamiento. La imagen vive en public/images y la
// sube Pepe con el nombre exacto de lib/proximos.ts. Mientras el JPG no
// exista (404), se muestra la tarjeta tipografica de reserva y la pagina
// no se rompe; en cuanto el archivo este, la portada aparece sola.
export default function ProximoCover({
  src,
  title,
  authorName,
}: {
  src: string;
  title: string;
  authorName: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative w-36 sm:w-40 shrink-0 aspect-[2/3] border border-[#DED7CC] bg-[#20201E] overflow-hidden">
      {/* Reserva tipografica: visible hasta que la portada cargue */}
      <div className="absolute inset-0 flex flex-col justify-between p-4 text-[#FCFAF6]">
        <span className="text-[10px] uppercase tracking-[0.25em] text-[#DED7CC]">
          Papel de Sobra
        </span>
        <span className="font-serif text-lg leading-snug">{title}</span>
        <span className="text-[11px] uppercase tracking-wider text-[#DED7CC]">
          {authorName}
        </span>
      </div>
      {!failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={`Portada de ${title}`}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
