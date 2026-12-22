import Link from "next/link";

import {
  MonitorSmartphone,
  Building2,
  UserRound,
  Clock3,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const modalities = [
  {
    icon: Building2,
    title: "Clases de inglés presenciales",
    description:
      "Aprendé inglés en nuestra sede de San Miguel, con grupos reducidos, clases dinámicas y acompañamiento personalizado.",
  },
  {
    icon: MonitorSmartphone,
    title: "Clases de inglés online",
    description:
      "Estudiá inglés desde cualquier lugar mediante encuentros virtuales en vivo y seguimiento durante tu aprendizaje.",
  },
  {
    icon: UserRound,
    title: "Clases de inglés personalizadas",
    description:
      "Programas adaptados a tu nivel de inglés, objetivos personales, necesidades profesionales y disponibilidad horaria.",
  },
];

const features = [
  "Cursos regulares de inglés de 10 meses",
  "Clases para niños, adolescentes y adultos",
  "Cursos intensivos de inglés",
  "Clases de conversación en inglés",
  "Apoyo escolar durante todo el año",
  "Inglés para profesiones específicas",
];

export default function ModalitiesSection() {
  return (
    <section
      id="modalities"
      aria-labelledby="modalities-title"
      className="relative overflow-hidden bg-[#f8fafc] py-12 sm:py-16 lg:py-20 2xl:py-28 scroll-mt-24"
    >
      {/* BACKGROUND */}
      <div
        aria-hidden="true"
        className="absolute right-0 bottom-0 w-[250px] h-[250px] lg:w-[500px] lg:h-[500px] bg-blue-100/40 rounded-full blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
        <div className="text-center max-w-4xl mx-auto">
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-xs sm:text-sm font-semibold mb-4 2xl:mb-8">
            MODALIDADES DE ESTUDIO
          </span>

          <h2
            id="modalities-title"
            className="text-3xl sm:text-4xl xl:text-5xl 2xl:text-6xl font-semibold text-gray-900 tracking-tight leading-tight"
          >
            Clases de inglés{" "}
            <span className="text-blue-800">presenciales y online</span>
          </h2>

          <p className="mt-4 lg:mt-5 2xl:mt-8 text-base lg:text-lg 2xl:text-xl text-gray-600 leading-relaxed">
            En I.N.K ofrecemos diferentes modalidades de estudio para adaptarnos
            a los horarios, necesidades y objetivos de cada estudiante.
          </p>
        </div>

        {/* MODALIDADES */}
        <ul className="mt-8 lg:mt-12 2xl:mt-20 grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5 2xl:gap-8 items-stretch">
          {modalities.map((item) => {
            const Icon = item.icon;

            return (
              <li
                key={item.title}
                className="group min-w-0 bg-white rounded-2xl 2xl:rounded-[28px] p-5 xl:p-6 2xl:p-10 border border-gray-200 shadow-sm hover:shadow-xl hover:border-blue-200 motion-safe:hover:-translate-y-1 transition-all duration-300"
              >
                {/* ICONO */}
                <div className="w-12 h-12 xl:w-14 xl:h-14 2xl:w-20 2xl:h-20 rounded-xl 2xl:rounded-3xl bg-blue-100 text-blue-700 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                  <Icon
                    aria-hidden="true"
                    className="w-6 h-6 xl:w-7 xl:h-7 2xl:w-10 2xl:h-10"
                  />
                </div>

                {/* CONTENIDO */}
                <div className="mt-4 2xl:mt-8">
                  <h3 className="text-lg xl:text-xl 2xl:text-3xl font-semibold text-gray-900 leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-3 2xl:mt-5 text-sm lg:text-base 2xl:text-lg text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>

        {/* SECCIÓN INFERIOR */}
        <div className="mt-10 lg:mt-14 2xl:mt-24 grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-8 2xl:gap-12 items-center">
          {/* TARJETA PRINCIPAL */}
          <div className="bg-gradient-to-br from-red-600 via-red-800 to-red-900 rounded-2xl xl:rounded-3xl 2xl:rounded-[32px] p-5 sm:p-6 xl:p-8 2xl:p-10 shadow-xl relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute top-0 right-0 w-52 h-52 rounded-full bg-cyan-300/20 blur-3xl pointer-events-none"
            />

            <div className="relative z-10">
              <div className="w-12 h-12 xl:w-14 xl:h-14 2xl:w-20 2xl:h-20 rounded-xl 2xl:rounded-3xl bg-white/10 border border-white/15 flex items-center justify-center">
                <Clock3
                  aria-hidden="true"
                  className="w-6 h-6 xl:w-7 xl:h-7 2xl:w-10 2xl:h-10 text-cyan-300"
                />
              </div>

              <h3 className="mt-5 2xl:mt-8 text-2xl sm:text-3xl 2xl:text-4xl font-semibold text-white leading-tight">
                Flexibilidad y acompañamiento
              </h3>

              <p className="mt-3 2xl:mt-6 text-white/90 text-sm sm:text-base 2xl:text-lg leading-relaxed">
                Nos adaptamos a cada estudiante para que aprender inglés sea una
                experiencia cómoda, efectiva y motivadora, independientemente de
                su edad o nivel.
              </p>

              <Link
                href="/inscriptions"
                className="mt-5 2xl:mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm sm:text-base font-semibold text-red-800 hover:bg-red-50 transition-colors"
              >
                Consultá por nuestras modalidades
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* PROGRAMAS DISPONIBLES */}
          <ul className="space-y-2.5 lg:space-y-3 2xl:space-y-5">
            {features.map((item) => (
              <li
                key={item}
                className="bg-white rounded-xl 2xl:rounded-2xl border border-gray-200 p-3 lg:p-4 2xl:p-6 flex items-center gap-3 2xl:gap-5 shadow-sm"
              >
                <div className="w-9 h-9 2xl:w-12 2xl:h-12 rounded-lg 2xl:rounded-xl bg-blue-100 flex items-center justify-center shrink-0">
                  <Sparkles
                    aria-hidden="true"
                    className="w-4 h-4 2xl:w-6 2xl:h-6 text-blue-700"
                  />
                </div>

                <p className="text-sm lg:text-base 2xl:text-lg text-gray-700 font-medium">
                  {item}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
