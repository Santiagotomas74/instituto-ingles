import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
  Globe,
  ArrowRight,
} from "lucide-react";

import {
  FaWhatsapp,
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
} from "react-icons/fa";

import { siteConfig } from "@/lib/seo";

/* ========================================= */
/* ENLACES DE NAVEGACIÓN */
/* ========================================= */

const navigationLinks = [
  {
    label: "Inicio",
    href: "/",
  },
  {
    label: "Sobre nosotros",
    href: "/#about",
  },
  {
    label: "Cursos de inglés",
    href: "/#levels",
  },
  {
    label: "Metodología",
    href: "/#methodology",
  },
  {
    label: "Certificación Cambridge",
    href: "/#cambridge",
  },
  {
    label: "Nuestros profesores",
    href: "/#teachers",
  },
  {
    label: "Testimonios",
    href: "/#testimonials",
  },
  {
    label: "Contacto",
    href: "/#contact",
  },
];

/* ========================================= */
/* PROGRAMAS */
/* ========================================= */

const programLinks = [
  {
    label: "Inglés para niños",
    href: "/#levels",
  },
  {
    label: "Inglés para adolescentes",
    href: "/#levels",
  },
  {
    label: "Inglés para adultos",
    href: "/#levels",
  },
  {
    label: "Cursos intensivos",
    href: "/#levels",
  },
  {
    label: "Preparación Cambridge",
    href: "/#cambridge",
  },
  {
    label: "Clases presenciales y online",
    href: "/#modalities",
  },
];

/* ========================================= */
/* GOOGLE MAPS */
/* ========================================= */

const googleMapsEmbed =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3285.6149704455106!2d-58.753302387921046!3d-34.56330285525341!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bc9632ce631f6b%3A0xf6206d3c20f731f9!2sInstituto%20New%20Knowledge!5e0!3m2!1ses-419!2sar!4v1779404183099!5m2!1ses-419!2sar";

const googleMapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Instituto+New+Knowledge+San+Miguel+Buenos+Aires";

/* ========================================= */
/* FOOTER */
/* ========================================= */

export default function Footer() {
  return (
    <footer className="bg-[#0f172a] text-white">
      <div
        className="
          max-w-7xl mx-auto
          px-5 sm:px-6 lg:px-8
          pt-10 pb-6
          lg:pt-12 lg:pb-7
          2xl:pt-16 2xl:pb-9
        "
      >
        {/* ========================================= */}
        {/* CONTENIDO PRINCIPAL */}
        {/* ========================================= */}

        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-4
            gap-x-6 gap-y-9
            xl:gap-x-10
            2xl:gap-x-12
          "
        >
          {/* ========================================= */}
          {/* INFORMACIÓN INSTITUCIONAL */}
          {/* ========================================= */}

          <div className="min-w-0">
            <Link
              href="/"
              aria-label="Ir al inicio del Instituto de Inglés I.N.K"
              className="
                block
                w-full max-w-[240px]
                mx-auto sm:mx-0
                rounded-2xl
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-blue-400
              "
            >
              <div
                className="
                  w-full
                  h-20 lg:h-24 2xl:h-28
                  rounded-2xl 2xl:rounded-3xl
                  bg-white
                  border border-slate-200
                  flex items-center justify-center
                  overflow-hidden
                  p-2.5 2xl:p-4
                  transition-shadow
                  hover:shadow-lg
                "
              >
                <img
                  src={siteConfig.logo}
                  alt="I.N.K Instituto New Knowledge, instituto de inglés en San Miguel"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              </div>
            </Link>

            <p
              className="
                mt-4 2xl:mt-6
                text-sm 2xl:text-base
                font-semibold
                text-white
                text-center sm:text-left
              "
            >
              Instituto New Knowledge
            </p>

            <p
              className="
                mt-2.5 2xl:mt-3
                text-sm 2xl:text-base
                text-slate-400
                leading-relaxed
                text-center sm:text-left
              "
            >
              Somos un instituto de inglés en San Miguel, Buenos Aires, con más
              de 15 años de experiencia en la enseñanza del idioma.
            </p>

            <p
              className="
                mt-2
                text-sm 2xl:text-base
                text-slate-400
                leading-relaxed
                text-center sm:text-left
              "
            >
              Ofrecemos una metodología dinámica, moderna y orientada a
              situaciones reales, acompañando a niños, adolescentes y adultos en
              su aprendizaje.
            </p>

            {/* REDES SOCIALES DEL INSTITUTO */}

            <div
              className="
                flex items-center
                justify-center sm:justify-start
                gap-3
                mt-5 2xl:mt-7
              "
            >
              {/* INSTAGRAM */}

              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram del Instituto de Inglés I.N.K"
                className="
                  w-10 h-10
                  2xl:w-12 2xl:h-12
                  rounded-xl 2xl:rounded-2xl
                  bg-white/10
                  border border-white/10
                  flex items-center justify-center
                  text-white
                  transition-all duration-200
                  hover:bg-pink-600
                  hover:-translate-y-0.5
                  focus-visible:outline-2
                  focus-visible:outline-offset-2
                  focus-visible:outline-pink-400
                "
              >
                <FaInstagram
                  aria-hidden="true"
                  className="w-5 h-5 2xl:w-6 2xl:h-6"
                />
              </a>

              {/* FACEBOOK */}

              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook del Instituto de Inglés I.N.K"
                className="
                  w-10 h-10
                  2xl:w-12 2xl:h-12
                  rounded-xl 2xl:rounded-2xl
                  bg-white/10
                  border border-white/10
                  flex items-center justify-center
                  text-white
                  transition-all duration-200
                  hover:bg-blue-600
                  hover:-translate-y-0.5
                  focus-visible:outline-2
                  focus-visible:outline-offset-2
                  focus-visible:outline-blue-400
                "
              >
                <FaFacebookF
                  aria-hidden="true"
                  className="w-4 h-4 2xl:w-5 2xl:h-5"
                />
              </a>
            </div>
          </div>

          {/* ========================================= */}
          {/* NAVEGACIÓN */}
          {/* ========================================= */}

          <nav
            aria-label="Navegación institucional del pie de página"
            className="min-w-0"
          >
            <FooterHeading title="Navegación" />

            <ul className="space-y-2.5 2xl:space-y-3.5">
              {navigationLinks.map((item) => (
                <li key={item.label}>
                  <FooterLink href={item.href} label={item.label} />
                </li>
              ))}
            </ul>
          </nav>

          {/* ========================================= */}
          {/* PROGRAMAS DE INGLÉS */}
          {/* ========================================= */}

          <nav aria-label="Programas y cursos de inglés" className="min-w-0">
            <FooterHeading title="Programas" />

            <ul className="space-y-2.5 2xl:space-y-3.5">
              {programLinks.map((item) => (
                <li key={item.label}>
                  <FooterLink href={item.href} label={item.label} />
                </li>
              ))}
            </ul>

            {/* CTA INSCRIPCIONES */}

            <Link
              href="/inscriptions"
              className="
                group
                mt-5 2xl:mt-7
                w-full
                min-h-10 2xl:min-h-12
                inline-flex
                items-center justify-center
                gap-2
                rounded-xl
                bg-blue-600
                hover:bg-blue-700
                px-3 py-2.5
                text-xs xl:text-sm
                font-semibold
                text-white
                text-center
                transition-colors
                focus-visible:outline-2
                focus-visible:outline-offset-2
                focus-visible:outline-blue-400
              "
            >
              Consultar por los cursos
              <ArrowRight
                aria-hidden="true"
                className="
                  w-4 h-4 shrink-0
                  transition-transform
                  group-hover:translate-x-0.5
                "
              />
            </Link>
          </nav>

          {/* ========================================= */}
          {/* INFORMACIÓN DE CONTACTO */}
          {/* ========================================= */}

          <div className="min-w-0">
            <FooterHeading title="Contacto" />

            <address
              className="
                not-italic
                space-y-4 2xl:space-y-5
                text-sm 2xl:text-base
                text-slate-400
              "
            >
              {/* UBICACIÓN */}

              <div className="flex items-start gap-3">
                <div className="footer-contact-icon">
                  <MapPin aria-hidden="true" className="w-4 h-4" />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-300 mb-1">
                    Ubicación
                  </p>

                  <p>San Miguel, Buenos Aires</p>
                  <p>Argentina</p>

                  <a
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      mt-1.5
                      inline-flex items-center gap-1
                      text-xs 2xl:text-sm
                      text-blue-400
                      hover:text-blue-300
                      transition-colors
                    "
                  >
                    Cómo llegar
                    <ArrowUpRight aria-hidden="true" className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* TELÉFONOS */}

              <div className="flex items-start gap-3">
                <div className="footer-contact-icon">
                  <Phone aria-hidden="true" className="w-4 h-4" />
                </div>

                <div className="min-w-0 space-y-1">
                  <p className="text-xs font-semibold text-slate-300">
                    Teléfonos
                  </p>

                  <a
                    href={`tel:${siteConfig.contact.phone}`}
                    className="
                      block
                      hover:text-white
                      transition-colors
                    "
                  >
                    11 2710-8566
                  </a>

                  <a
                    href={`tel:${siteConfig.contact.secondaryPhone}`}
                    className="
                      block
                      hover:text-white
                      transition-colors
                    "
                  >
                    11 6981-0175
                  </a>
                </div>
              </div>

              {/* CORREOS ELECTRÓNICOS */}

              <div className="flex items-start gap-3">
                <div className="footer-contact-icon">
                  <Mail aria-hidden="true" className="w-4 h-4" />
                </div>

                <div className="min-w-0 space-y-1">
                  <p className="text-xs font-semibold text-slate-300">
                    Correo electrónico
                  </p>

                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="
                      block
                      text-xs xl:text-sm
                      [overflow-wrap:anywhere]
                      hover:text-white
                      transition-colors
                    "
                  >
                    {siteConfig.contact.email}
                  </a>

                  <a
                    href={`mailto:${siteConfig.contact.secondaryEmail}`}
                    className="
                      block
                      text-xs xl:text-sm
                      [overflow-wrap:anywhere]
                      hover:text-white
                      transition-colors
                    "
                  >
                    {siteConfig.contact.secondaryEmail}
                  </a>
                </div>
              </div>
            </address>

            {/* ========================================= */}
            {/* MAPA */}
            {/* ========================================= */}

            <div
              className="
                mt-4 2xl:mt-5
                w-full
                h-[155px]
                sm:h-[170px]
                lg:h-[150px]
                2xl:h-[190px]
                rounded-xl 2xl:rounded-2xl
                overflow-hidden
                border border-white/10
                bg-slate-800
              "
            >
              <iframe
                src={googleMapsEmbed}
                title="Ubicación del Instituto de Inglés I.N.K New Knowledge en San Miguel, Buenos Aires"
                width="100%"
                height="100%"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="block w-full h-full border-0"
              />
            </div>
          </div>
        </div>

        {/* ========================================= */}
        {/* COPYRIGHT Y PRIVACIDAD */}
        {/* ========================================= */}

        <div
          className="
            mt-9 lg:mt-10 2xl:mt-14
            pt-5 2xl:pt-7
            border-t border-white/10
            flex flex-col
            md:flex-row
            items-center
            justify-between
            gap-3
          "
        >
          <p
            className="
              text-xs 2xl:text-sm
              text-slate-400
              text-center md:text-left
              leading-relaxed
            "
          >
            © {new Date().getFullYear()} I.N.K Instituto de Inglés. Todos los
            derechos reservados.
          </p>

          <nav
            aria-label="Información legal"
            className="
              flex flex-wrap
              items-center justify-center
              gap-x-5 gap-y-2
            "
          >
            <Link
              href="/politica-de-privacidad"
              className="
                text-xs 2xl:text-sm
                text-slate-400
                hover:text-white
                transition-colors
              "
            >
              Política de privacidad
            </Link>
          </nav>
        </div>

        {/* ========================================= */}
        {/* CRÉDITOS DEL DESARROLLADOR */}
        {/* ========================================= */}

        <div
          className="
            mt-6 2xl:mt-9
            pt-5 2xl:pt-7
            border-t border-slate-800
            flex flex-col
            sm:flex-row
            items-center justify-center
            gap-4 sm:gap-8 2xl:gap-12
          "
        >
          {/* INFORMACIÓN DEL DESARROLLADOR */}

          <div className="text-center">
            <p className="text-xs 2xl:text-sm text-slate-400">
              Desarrollado por{" "}
              <span className="text-white font-semibold">Santiago Taher</span>
            </p>

            <p className="mt-1 text-[11px] 2xl:text-xs text-slate-400">
              Respaldado por{" "}
              <span className="text-slate-300 font-medium">
                ST Tech Solutions
              </span>
            </p>
          </div>

          {/* REDES DEL DESARROLLADOR */}

          <div
            className="
              flex flex-wrap
              items-center justify-center
              gap-2.5 2xl:gap-3.5
            "
          >
            {/* LINKEDIN */}

            <a
              href="https://www.linkedin.com/in/santiago-taher-239008317/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn de Santiago Taher"
              className="
                developer-social
                hover:bg-[#0A66C2]
                hover:text-white
              "
            >
              <FaLinkedinIn aria-hidden="true" className="w-4 h-4" />
            </a>

            {/* INSTAGRAM */}

            <a
              href="https://www.instagram.com/s_tech.solutions/?hl=es"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de ST Tech Solutions"
              className="
                developer-social
                hover:bg-pink-600
                hover:text-white
              "
            >
              <FaInstagram aria-hidden="true" className="w-4 h-4" />
            </a>

            {/* WHATSAPP */}

            <a
              href="https://wa.me/541126042925"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contactar a ST Tech Solutions por WhatsApp"
              className="
                developer-social
                hover:bg-[#25D366]
                hover:text-white
              "
            >
              <FaWhatsapp aria-hidden="true" className="w-[18px] h-[18px]" />
            </a>

            {/* SITIO WEB */}

            <a
              href="https://santiago-taher-portafolio.vercel.app/services"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Servicios de desarrollo web de ST Tech Solutions"
              className="
                developer-social
                hover:bg-indigo-600
                hover:text-white
              "
            >
              <Globe aria-hidden="true" className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ========================================= */
/* TÍTULO DE SECCIÓN */
/* ========================================= */

function FooterHeading({ title }: { title: string }) {
  return (
    <div className="mb-4 2xl:mb-6">
      <h2
        className="
          text-base lg:text-lg 2xl:text-xl
          font-semibold
          text-white
          tracking-tight
        "
      >
        {title}
      </h2>

      <div
        aria-hidden="true"
        className="
          mt-2
          w-8 h-0.5
          rounded-full
          bg-blue-500
        "
      />
    </div>
  );
}

/* ========================================= */
/* ENLACES DEL FOOTER */
/* ========================================= */

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="
        group
        inline-flex
        items-center
        gap-2
        text-sm 2xl:text-base
        text-slate-400
        leading-relaxed
        hover:text-white
        transition-colors
        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-blue-400
        rounded-sm
      "
    >
      <span
        aria-hidden="true"
        className="
          w-1 h-1
          rounded-full
          bg-slate-600
          shrink-0
          group-hover:bg-blue-400
          transition-colors
        "
      />

      {label}
    </Link>
  );
}
