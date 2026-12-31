'use client';
import React from 'react';
import { Mail, Instagram, Facebook, Music2, Youtube, Download } from 'lucide-react';

// Sin formularios: el contacto es por correo y los recursos gratuitos se
// descargan en sus paginas. El boletin se conectara a MailerLite cuando
// la captacion este montada; hasta entonces no se simula ninguna alta.
export default function ContactSection() {
  return (
    <section id="contacto" className="py-24 bg-[#F5F1E9] border-b border-[#DED7CC]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-6 space-y-8">
            <div>
              <span className="font-sans text-xs uppercase tracking-[0.25em] text-[#713B40] block mb-2">
                Contacto
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-[#20201E] mb-4">
                Contacto con la Editorial
              </h2>
              <p className="font-sans text-base text-[#77736D] leading-relaxed">
                Para cualquier consulta sobre nuestros libros, escríbenos por correo
                o síguenos en nuestras redes sociales.
              </p>
            </div>
            <div className="space-y-6 pt-4">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-[#FCFAF6] border border-[#DED7CC] text-[#713B40]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-medium text-[#20201E]">Correo electrónico</h4>
                  <a href="mailto:papeldesobra@protonmail.com" className="font-sans text-sm text-[#77736D] hover:text-[#713B40] underline">
                    papeldesobra@protonmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-[#FCFAF6] border border-[#DED7CC] text-[#713B40]">
                  <Instagram className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-medium text-[#20201E]">Instagram</h4>
                  <a href="https://www.instagram.com/papel_de_sobra/" target="_blank" rel="noopener noreferrer" className="font-sans text-sm text-[#77736D] hover:text-[#713B40] underline">
                    @papel_de_sobra
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-[#FCFAF6] border border-[#DED7CC] text-[#713B40]">
                  <Facebook className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-medium text-[#20201E]">Facebook</h4>
                  <a href="https://www.facebook.com/profile.php?id=61597995111510" target="_blank" rel="noopener noreferrer" className="font-sans text-sm text-[#77736D] hover:text-[#713B40] underline">
                    Papel de Sobra
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-[#FCFAF6] border border-[#DED7CC] text-[#713B40]">
                  <Music2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-medium text-[#20201E]">TikTok</h4>
                  <a href="https://www.tiktok.com/@papel_de_sobra" target="_blank" rel="noopener noreferrer" className="font-sans text-sm text-[#77736D] hover:text-[#713B40] underline">
                    @papel_de_sobra
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-[#FCFAF6] border border-[#DED7CC] text-[#713B40]">
                  <Youtube className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-medium text-[#20201E]">YouTube</h4>
                  <a href="https://www.youtube.com/@PAPELDESOBRA" target="_blank" rel="noopener noreferrer" className="font-sans text-sm text-[#77736D] hover:text-[#713B40] underline">
                    @PAPELDESOBRA
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="bg-[#FCFAF6] border border-[#DED7CC] p-8 shadow-sm space-y-6">
              <div className="flex items-center space-x-3">
                <Download className="w-5 h-5 text-[#713B40]" />
                <h4 className="font-serif text-2xl text-[#20201E]">Recursos gratuitos</h4>
              </div>
              <p className="font-sans text-sm text-[#77736D] leading-relaxed">
                Plantillas y hojas imprimibles que acompañan a nuestros libros,
                en descarga directa y sin registro.
              </p>
              <div className="space-y-3">
                <a href="/tarot" className="block border border-[#DED7CC] p-4 hover:border-[#713B40] transition-colors">
                  <span className="font-serif text-lg text-[#20201E] block">8 plantillas imprimibles de tarot</span>
                  <span className="font-sans text-xs text-[#77736D]">Para practicar lecturas sin memorizar significados.</span>
                </a>
                <a href="/habitos" className="block border border-[#DED7CC] p-4 hover:border-[#713B40] transition-colors">
                  <span className="font-serif text-lg text-[#20201E] block">Hojas de seguimiento de hábitos</span>
                  <span className="font-sans text-xs text-[#77736D]">20 hojas para colorear en A4 y guía de bolsillo.</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
