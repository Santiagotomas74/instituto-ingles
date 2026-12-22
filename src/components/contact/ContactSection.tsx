import {
  MapPin,
  Phone,
  Mail,
  Clock3,
  ExternalLink,
  Navigation,
} from "lucide-react";

import { FaInstagram, FaFacebookF } from "react-icons/fa";

import { siteConfig } from "@/lib/seo";

const contactLinkClass =
  "block w-fit max-w-full text-gray-600 hover:text-blue-700 hover:underline underline-offset-4 transition-colors [overflow-wrap:anywhere]";

const iconContainerClass =
  "w-10 h-10 xl:w-12 xl:h-12 2xl:w-14 2xl:h-14 rounded-xl 2xl:rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0";

const iconClass = "w-5 h-5 xl:w-6 xl:h-6 2xl:w-7 2xl:h-7";

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-white py-12 sm:py-16 lg:py-20 2xl:py-24 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
        <div className="text-center mb-8 lg:mb-12 2xl:mb-16">
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-xs sm:text-sm font-semibold mb-4">
            CONTACTO Y UBICACIÓN
          </span>

          <h2
            id="contact-title"
            className="text-3xl sm:text-4xl xl:text-5xl 2xl:text-6xl font-semibold tracking-tight text-gray-900 leading-tight"
          >
            Contactá a nuestro{" "}
            <span className="text-blue-800">
              instituto de inglés en San Miguel
            </span>
          </h2>

          <p className="mt-4 lg:mt-5 2xl:mt-6 text-base lg:text-lg 2xl:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Estamos para ayudarte a encontrar el curso de inglés ideal para vos.
            Consultanos por nuestras modalidades, horarios e inscripciones.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-8 2xl:gap-12 items-stretch">
          {/* INFORMACIÓN DE CONTACTO */}
          <div className="min-w-0 bg-[#f8fafc] border border-gray-200 rounded-2xl 2xl:rounded-3xl p-5 sm:p-6 xl:p-8 2xl:p-10 shadow-sm">
            <address className="not-italic space-y-5 2xl:space-y-8">
              {/* DIRECCIÓN */}
              <div className="flex items-start gap-3 2xl:gap-5">
                <div className={iconContainerClass}>
                  <MapPin aria-hidden="true" className={iconClass} />
                </div>

                <div className="min-w-0">
                  <h3 className="text-base xl:text-lg 2xl:text-2xl font-semibold text-gray-900">
                    Nuestra sede
                  </h3>

                  <p className="mt-2 text-sm lg:text-base 2xl:text-lg text-gray-600 leading-relaxed">
                    {siteConfig.location.streetAddress}
                    <br />
                    {siteConfig.location.city}, {siteConfig.location.province}
                    <br />
                    {siteConfig.location.country}
                  </p>

                  <a
                    href={siteConfig.maps.directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline underline-offset-4"
                  >
                    Ver ubicación en Google Maps
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* TELÉFONOS */}
              <div className="flex items-start gap-3 2xl:gap-5">
                <div className={iconContainerClass}>
                  <Phone aria-hidden="true" className={iconClass} />
                </div>

                <div className="min-w-0">
                  <h3 className="text-base xl:text-lg 2xl:text-2xl font-semibold text-gray-900">
                    Teléfonos
                  </h3>

                  <div className="mt-2 space-y-1 text-sm lg:text-base 2xl:text-lg">
                    <a
                      href={`tel:${siteConfig.contact.phone}`}
                      className={contactLinkClass}
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>

                    <a
                      href={`tel:${siteConfig.contact.secondaryPhone}`}
                      className={contactLinkClass}
                    >
                      {siteConfig.contact.secondaryPhoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              {/* CORREOS */}
              <div className="flex items-start gap-3 2xl:gap-5">
                <div className={iconContainerClass}>
                  <Mail aria-hidden="true" className={iconClass} />
                </div>

                <div className="min-w-0">
                  <h3 className="text-base xl:text-lg 2xl:text-2xl font-semibold text-gray-900">
                    Correo electrónico
                  </h3>

                  <div className="mt-2 space-y-1 text-sm lg:text-base 2xl:text-lg">
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className={contactLinkClass}
                    >
                      {siteConfig.contact.email}
                    </a>

                    <a
                      href={`mailto:${siteConfig.contact.secondaryEmail}`}
                      className={contactLinkClass}
                    >
                      {siteConfig.contact.secondaryEmail}
                    </a>
                  </div>
                </div>
              </div>
            </address>

            {/* HORARIOS */}
            <div className="mt-5 2xl:mt-8 flex items-start gap-3 2xl:gap-5">
              <div className={iconContainerClass}>
                <Clock3 aria-hidden="true" className={iconClass} />
              </div>

              <div className="min-w-0">
                <h3 className="text-base xl:text-lg 2xl:text-2xl font-semibold text-gray-900">
                  Horarios de atención
                </h3>

                <dl className="mt-2 space-y-2 text-sm lg:text-base 2xl:text-lg text-gray-600">
                  {siteConfig.openingHours.map((schedule) => (
                    <div key={schedule.label}>
                      <dt className="font-medium text-gray-700">
                        {schedule.label}
                      </dt>

                      <dd>
                        <time dateTime={schedule.opens}>{schedule.opens}</time>

                        {" a "}

                        <time dateTime={schedule.closes}>
                          {schedule.closes}
                        </time>

                        {" hs"}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* REDES SOCIALES */}
            <div className="mt-6 2xl:mt-8 pt-5 2xl:pt-8 border-t border-gray-200">
              <h3 className="text-lg 2xl:text-2xl font-semibold text-gray-900">
                Seguinos en nuestras redes sociales
              </h3>

              <p className="mt-2 text-sm 2xl:text-base text-gray-500 leading-relaxed">
                Conocé las novedades, actividades y eventos de nuestro instituto
                de inglés.
              </p>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* INSTAGRAM */}
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram de I.N.K Instituto de Inglés"
                  className="group min-w-0 flex items-center gap-3 bg-gradient-to-br from-pink-600 via-fuchsia-700 to-orange-600 text-white px-3 py-3 2xl:px-5 2xl:py-4 rounded-xl 2xl:rounded-2xl shadow-md motion-safe:hover:-translate-y-0.5 transition-all duration-300"
                >
                  <div className="w-9 h-9 2xl:w-12 2xl:h-12 rounded-lg 2xl:rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                    <FaInstagram
                      aria-hidden="true"
                      className="w-5 h-5 2xl:w-6 2xl:h-6"
                    />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-white/90">Instagram</p>

                    <span className="text-sm 2xl:text-base font-semibold">
                      @i.n.k2010
                    </span>
                  </div>
                </a>

                {/* FACEBOOK */}
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook de I.N.K Instituto de Inglés"
                  className="group min-w-0 flex items-center gap-3 bg-blue-700 hover:bg-blue-800 text-white px-3 py-3 2xl:px-5 2xl:py-4 rounded-xl 2xl:rounded-2xl shadow-md motion-safe:hover:-translate-y-0.5 transition-all duration-300"
                >
                  <div className="w-9 h-9 2xl:w-12 2xl:h-12 rounded-lg 2xl:rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                    <FaFacebookF
                      aria-hidden="true"
                      className="w-5 h-5 2xl:w-6 2xl:h-6"
                    />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-blue-100">Facebook</p>

                    <span className="text-sm 2xl:text-base font-semibold">
                      I.N.K
                    </span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* MAPA */}
          <div className="min-w-0 flex flex-col overflow-hidden rounded-2xl 2xl:rounded-3xl border border-gray-200 shadow-sm bg-[#f8fafc]">
            <div className="p-4 sm:p-5 2xl:p-6">
              <div className="flex items-center gap-3">
                <div className={iconContainerClass}>
                  <MapPin aria-hidden="true" className={iconClass} />
                </div>

                <div>
                  <h3 className="text-base xl:text-lg 2xl:text-2xl font-semibold text-gray-900">
                    ¿Dónde estamos?
                  </h3>

                  <p className="mt-1 text-sm text-gray-600">
                    {siteConfig.location.streetAddress},{" "}
                    {siteConfig.location.city}
                  </p>
                </div>
              </div>
            </div>

            {/* GOOGLE MAPS */}
            <div className="relative flex-1 min-h-[300px] sm:min-h-[400px] lg:min-h-[450px]">
              <iframe
                title="Ubicación de I.N.K Instituto New Knowledge en Marcos Sastre 4756, San Miguel"
                src={siteConfig.maps.embed}
                width="100%"
                height="100%"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>

            <div className="p-4 sm:p-5 border-t border-gray-200 bg-white">
              <a
                href={siteConfig.maps.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 bg-blue-700 hover:bg-blue-800 text-white rounded-xl px-4 py-3 text-sm sm:text-base font-semibold transition-colors"
              >
                <Navigation size={18} aria-hidden="true" />
                Cómo llegar al instituto
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
