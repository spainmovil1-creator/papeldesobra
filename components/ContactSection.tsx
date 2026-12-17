'use client';
import React, { useState } from 'react';
import { Mail, Send, CheckCircle2 } from 'lucide-react';

export default function ContactSection() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: 'Manuscritos / Propuestas',
    message: ''
  });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.email || !contactForm.message) return;
    setFormSubmitted(true);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSubscribed(true);
  };

  return (
    <section id="contacto" className="py-24 bg-[#F5F1E9] border-b border-[#DED7CC]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Column: Contact Info */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <span className="font-sans text-xs uppercase tracking-[0.25em] text-[#713B40] block mb-2">
                Atención y Envíos
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-[#20201E] mb-4">
                Contacto con la Editorial
              </h2>
              <p className="font-sans text-base text-[#77736D] leading-relaxed">
                ¿Desea enviar una propuesta de manuscrito, realizar una consulta comercial o prensa? Estamos a su disposición.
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
            </div>

            {/* Newsletter Subscription Box */}
            <div className="bg-[#FCFAF6] border border-[#DED7CC] p-6 mt-8 shadow-sm">
              <h4 className="font-serif text-xl text-[#20201E] mb-2">Boletín de Novedades</h4>
              <p className="font-sans text-xs text-[#77736D] mb-4">
                Reciba avisos puntuales sobre nuevas publicaciones y encuentros literarios. Sin spam.
              </p>
              {newsletterSubscribed ? (
                <div className="flex items-center space-x-2 text-[#713B40] font-sans text-sm py-2">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Gracias por suscribirse a nuestra lista de correo.</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Su correo electrónico..."
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    required
                    className="flex-1 px-4 py-2.5 bg-[#F5F1E9] border border-[#DED7CC] text-[#20201E] font-sans text-sm focus:outline-none focus:border-[#713B40]"
                  />
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#20201E] text-[#FCFAF6] font-sans text-xs uppercase tracking-wider hover:bg-[#713B40] transition-colors"
                  >
                    Unirse
                  </button>
                </form>
              )}
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-6 bg-[#FCFAF6] border border-[#DED7CC] p-8 md:p-10 shadow-sm">
            <h3 className="font-serif text-2xl text-[#20201E] mb-6">Envíenos un mensaje</h3>

            {formSubmitted ? (
              <div className="text-center py-16 space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#713B40] mx-auto" />
                <h4 className="font-serif text-2xl text-[#20201E]">Mensaje enviado con éxito</h4>
                <p className="font-sans text-sm text-[#77736D]">
                  Hemos recibido su consulta. Nos pondremos en contacto con usted a la mayor brevedad posible.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="mt-6 px-6 py-2.5 bg-[#20201E] text-[#FCFAF6] font-sans text-xs uppercase tracking-wider hover:bg-[#713B40] transition-colors"
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-5">
                <div>
                  <label className="block font-sans text-xs uppercase tracking-wider text-[#77736D] mb-2">
                    Nombre y Apellidos
                  </label>
                  <input
                    type="text"
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    className="w-full px-4 py-3 bg-[#F5F1E9] border border-[#DED7CC] text-[#20201E] font-sans text-sm focus:outline-none focus:border-[#713B40]"
                    placeholder="Su nombre..."
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs uppercase tracking-wider text-[#77736D] mb-2">
                    Correo Electrónico
                  </label>
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full px-4 py-3 bg-[#F5F1E9] border border-[#DED7CC] text-[#20201E] font-sans text-sm focus:outline-none focus:border-[#713B40]"
                    placeholder="correo@ejemplo.com..."
                  />
                </div>

                <div>
                  <label className="block font-sans text-xs uppercase tracking-wider text-[#77736D] mb-2">
                    Asunto
                  </label>
                  <select
                    value={contactForm.subject}
                    onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                    className="w-full px-4 py-3 bg-[#F5F1E9] border border-[#DED7CC] text-[#20201E] font-sans text-sm focus:outline-none focus:border-[#713B40]"
                  >
                    <option value="Manuscritos / Propuestas">Manuscritos / Propuestas</option>
                    <option value="Prensa y Reseñas">Prensa y Reseñas</option>
                    <option value="Librerías y Distribución">Librerías y Distribución</option>
                    <option value="Consulta General">Consulta General</option>
                  </select>
                </div>

                <div>
                  <label className="block font-sans text-xs uppercase tracking-wider text-[#77736D] mb-2">
                    Mensaje
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    className="w-full px-4 py-3 bg-[#F5F1E9] border border-[#DED7CC] text-[#20201E] font-sans text-sm focus:outline-none focus:border-[#713B40]"
                    placeholder="Escriba su mensaje aquí..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#20201E] text-[#FCFAF6] font-sans text-xs uppercase tracking-widest hover:bg-[#713B40] transition-colors flex items-center justify-center space-x-2"
                >
                  <span>Enviar mensaje</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}

          </div>

        </div>
      </div>
    </section>
  );
}
