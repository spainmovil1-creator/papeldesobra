'use client';

import { useState } from 'react';

// Portada de un proximo lanzamiento. La imagen vive en public/images y la
// sube Pepe con el nombre exacto de lib/proximos.ts. Si el JPG no existe
// (404), se muestra la tarjeta tipografica de reserva y la pagina no se
// rompe. La imagen se pinta siempre visible (sin depender de onLoad):
// si carga desde cache antes de la hidratacion, el evento load puede no
// llegar a React y la portada quedaria invisible tras la reserva.
export default function ProximoCover({
  src,
  title,
  authorName,
}: {
  src: string;
  title: string;
  authorName: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative w-44 sm:w-52 shrink-0 self-start border border-[#CFC6B8] bg-white shadow-[0_10px_30px_rgba(32,32,30,0.18)] overflow-hidden ${
        failed ? 'aspect-[2/3]' : ''
      }`}
    >
      {/* Reserva tipografica: solo se ve si la portada falla */}
      <div className="absolute inset-0 flex flex-col justify-between bg-[#20201E] p-4 text-[#FCFAF6]">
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
          onError={() => setFailed(true)}
          className="relative block h-auto w-full object-contain"
        />
      )}
    </div>
  );
}
