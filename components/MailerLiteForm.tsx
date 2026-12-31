'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';

declare global {
  interface Window {
    ml_webform_success_50550935?: () => void;
  }
}

export default function MailerLiteForm() {
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    window.ml_webform_success_50550935 = () => setSuccess(true);
    fetch(
      'https://assets.mailerlite.com/jsonp/2896307/forms/208363349649393480/takel',
    ).catch(() => undefined);
    return () => {
      delete window.ml_webform_success_50550935;
    };
  }, []);

  return (
    <div
      id="mlb2-50550935"
      className="ml-form-embedContainer ml-subscribe-form ml-subscribe-form-50550935"
    >
      <span className="text-xs uppercase tracking-[0.25em] text-[#DED7CC] block mb-2">
        Lista de espera
      </span>
      <h2 className="font-serif text-3xl font-medium mb-3">
        Sé de los primeros en leerlos
      </h2>
      <p className="text-[#DED7CC] leading-relaxed mb-6 max-w-2xl">
        Déjanos tu correo y te avisaremos cuando puedas leer nuestros próximos
        libros antes de que salgan a la venta. Sin spam: solo novedades de
        Papel de Sobra.
      </p>

      {success ? (
        <div className="row-success" role="status">
          <h3 className="font-serif text-2xl font-medium mb-2">Casi está</h3>
          <p className="text-[#DED7CC] leading-relaxed max-w-2xl">
            Te hemos enviado un correo de confirmación. Pulsa el enlace que
            lleva dentro y quedarás dentro de la lista de lectores anticipados.
            Si no lo ves, mira en spam o promociones.
          </p>
        </div>
      ) : (
        <form
          className="ml-block-form row-form max-w-xl"
          action="https://assets.mailerlite.com/jsonp/2896307/forms/208363349649393480/subscribe"
          data-code=""
          method="post"
          target="_blank"
        >
          <div className="ml-form-formContent">
            <div className="ml-form-fieldRow ml-last-item">
              <div className="ml-field-group ml-field-email ml-validate-email ml-validate-required">
                <input
                  aria-label="Tu correo electrónico"
                  aria-required="true"
                  type="email"
                  required
                  className="w-full bg-[#FCFAF6] border border-[#DED7CC]/40 px-4 py-3 text-[#20201E] placeholder:text-[#77736D]"
                  data-inputmask=""
                  name="fields[email]"
                  placeholder="Tu correo electrónico"
                  autoComplete="email"
                />
              </div>
            </div>
          </div>

          <div className="ml-form-checkboxRow ml-validate-required mt-4">
            <label className="flex items-start gap-3 cursor-pointer text-sm leading-relaxed text-[#DED7CC]">
              <input type="checkbox" required className="mt-1 shrink-0" />
              <span className="label-description">
                Acepto recibir correos de Papel de Sobra con novedades y libros
                anticipados. Puedo darme de baja en cualquier momento. He leído
                la política de privacidad.
              </span>
            </label>
          </div>

          <div className="ml-form-recaptcha ml-validate-required mt-5 overflow-x-auto">
            <div
              className="g-recaptcha"
              data-sitekey="6Lf1KHQUAAAAAFNKEX1hdSWCS3mRMv4FlFaNslaD"
            />
          </div>

          <input type="hidden" name="ml-submit" value="1" />
          <div className="ml-form-embedSubmit mt-5">
            <button
              type="submit"
              className="primary bg-[#713B40] hover:bg-[#5d3035] transition-colors text-[#FCFAF6] px-6 py-3 text-sm uppercase tracking-wider"
            >
              Quiero leerlos antes
            </button>
            <button
              disabled
              style={{ display: 'none' }}
              type="button"
              className="loading"
            >
              <span>Cargando…</span>
            </button>
          </div>
          <input type="hidden" name="anticsrf" value="true" />
        </form>
      )}

      <Script src="https://www.google.com/recaptcha/api.js" strategy="afterInteractive" />
      <Script
        src="https://groot.mailerlite.com/js/w/webforms.min.js?v6332a7a4d14b62ac7a934a2e54b967a2"
        strategy="afterInteractive"
      />
    </div>
  );
}
