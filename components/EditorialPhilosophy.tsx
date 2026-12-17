'use client';
import React from 'react';
import { BookOpen } from 'lucide-react';

export default function EditorialPhilosophy() {
  return (
    <section id="editorial" className="py-28 bg-[#FCFAF6] border-b border-[#DED7CC] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center space-y-8">
          
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#F5F1E9] border border-[#DED7CC]">
            <BookOpen className="w-4 h-4 text-[#713B40]" />
            <span className="font-sans text-xs font-medium uppercase tracking-[0.25em] text-[#713B40]">
              La Editorial
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal leading-[1.2] text-[#20201E] max-w-3xl mx-auto">
            «PAPEL DE SOBRA es un proyecto editorial independiente nacido de una idea sencilla: publicar libros claros, bien estructurados y pensados para el lector.»
          </h2>

          <div className="max-w-2xl mx-auto font-sans text-base md:text-lg text-[#77736D] space-y-6 leading-relaxed pt-4 border-t border-[#DED7CC]">
            <p>
              Editamos obras de desarrollo personal, empresa, sociedad e historia, priorizando siempre el contenido por encima del ruido. Cada título busca aportar valor, ya sea para informar, acompañar o entretener, dejando que las páginas hablen por sí mismas.
            </p>
            <p className="font-serif italic text-2xl text-[#713B40] pt-4">
              «Porque si un libro no merece tu tiempo, es papel de sobra».
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
