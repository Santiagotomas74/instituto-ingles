import Link from "next/link";

import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";

export default function CTASection() {
  return (
    <section
      id="inscriptions"
      aria-labelledby="cta-title"
      className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-sky-500 py-14 sm:py-16 lg:py-20 2xl:py-28 scroll-mt-24"
    >
      {/* BACKGROUND */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 w-72 h-72 lg:w-96 lg:h-96 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"
      />

      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 w-[300px] h-[300px] lg:w-[500px] lg:h-[500px] bg-blue-300/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none"
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* BADGE */}
        <div className="inline-flex items-center gap-2 bg-white/15 border border-white/20 text-white px-4 py-2 rounded-full text-xs sm:text-sm font-medium shadow-md">
          <Sparkles size={16} aria-hidden="true" />
          Consultá por las próximas inscripciones
        </div>

        {/* TÍTULO */}
        <h2
          id="cta-title"
          className="mt-5 lg:mt-6 2xl:mt-8 text-white text-3xl sm:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-semibold tracking-tight leading-tight"
        >
          Comenzá a aprender inglés en San Miguel
        </h2>

        {/* DESCRIPCIÓN */}
        <p className="mt-4 lg:mt-6 2xl:mt-8 text-white/95 text-base sm:text-lg 2xl:text-2xl leading-relaxed max-w-3xl mx-auto">
          Descubrí nuestros cursos de inglés para niños, adolescentes y adultos.
          Elegí entre clases presenciales y online, con acompañamiento
          personalizado durante tu aprendizaje.
        </p>

        {/* BOTONES */}
        <div className="mt-7 lg:mt-9 2xl:mt-12 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 2xl:gap-5">
          <Link
            href="/inscriptions"
            className="w-full sm:w-auto min-h-12 2xl:min-h-14 bg-white text-blue-700 px-6 lg:px-8 2xl:px-10 py-3 2xl:py-4 rounded-xl 2xl:rounded-2xl text-sm sm:text-base 2xl:text-lg font-semibold shadow-lg hover:bg-blue-50 motion-safe:hover:scale-[1.02] transition-all duration-300 inline-flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Inscribirme a un curso de inglés
            <ArrowRight size={18} aria-hidden="true" />
          </Link>

          <Link
            href="/#contact"
            className="w-full sm:w-auto min-h-12 2xl:min-h-14 border border-white/40 bg-white/10 text-white px-6 lg:px-8 2xl:px-10 py-3 2xl:py-4 rounded-xl 2xl:rounded-2xl text-sm sm:text-base 2xl:text-lg font-semibold hover:bg-white hover:text-blue-700 transition-all duration-300 inline-flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Solicitar información
          </Link>
        </div>

        {/* TEXTO COMPLEMENTARIO */}
        <p className="mt-5 text-white/85 text-xs sm:text-sm">
          I.N.K Instituto New Knowledge · San Miguel, Buenos Aires
        </p>
      </div>
    </section>
  );
}
