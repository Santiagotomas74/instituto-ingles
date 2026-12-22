import Image from "next/image";

import { Award, Users, Globe, GraduationCap, Sparkles } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "+1500",
    label: "Estudiantes formados",
    description: "Niños, adolescentes y adultos aprendiendo inglés desde 2010.",
  },
  {
    icon: Award,
    value: "+15",
    label: "Años de experiencia",
    description: "Trayectoria enseñando inglés en San Miguel, Buenos Aires.",
  },
  {
    icon: GraduationCap,
    value: "Cambridge",
    label: "Preparación académica",
    description:
      "Cursos orientados a exámenes y certificaciones internacionales.",
  },
  {
    icon: Globe,
    value: "Online",
    label: "Y presencial",
    description: "Modalidades adaptadas a diferentes edades y necesidades.",
  },
];

const achievements = [
  "Preparación para certificaciones internacionales",
  "Clases de inglés para todas las edades y niveles",
  "Cursos de conversación y apoyo escolar",
  "Inglés orientado a profesiones específicas",
  "Evaluaciones orales y escritas en sede propia",
  "Metodología basada en situaciones reales",
];

export default function StatsSection() {
  return (
    <section
      id="stats"
      aria-labelledby="stats-title"
      className="relative overflow-hidden bg-[#f8fafc] py-12 sm:py-16 lg:py-20 2xl:py-28 scroll-mt-24"
    >
      <div
        aria-hidden="true"
        className="absolute left-0 bottom-0 w-[250px] h-[250px] lg:w-[500px] lg:h-[500px] bg-blue-100/40 rounded-full blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
        <div className="text-center max-w-4xl mx-auto">
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-xs sm:text-sm font-semibold mb-4 2xl:mb-8">
            NUESTRA TRAYECTORIA
          </span>

          <h2
            id="stats-title"
            className="text-3xl sm:text-4xl xl:text-5xl 2xl:text-6xl font-semibold text-gray-900 tracking-tight leading-tight"
          >
            Más de 15 años{" "}
            <span className="text-blue-800">
              enseñando inglés en San Miguel
            </span>
          </h2>

          <p className="mt-4 lg:mt-5 2xl:mt-8 text-base lg:text-lg 2xl:text-xl text-gray-600 leading-relaxed">
            Desde 2010 acompañamos a estudiantes en su crecimiento académico,
            personal y profesional, brindando herramientas para comunicarse en
            inglés.
          </p>
        </div>

        {/* ESTADÍSTICAS */}
        <ul className="mt-8 lg:mt-12 2xl:mt-20 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5 2xl:gap-8 items-stretch">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <li
                key={item.label}
                className="group min-w-0 bg-white rounded-2xl 2xl:rounded-[30px] p-5 xl:p-6 2xl:p-8 border border-gray-200 shadow-sm hover:shadow-xl motion-safe:hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 xl:w-14 xl:h-14 2xl:w-20 2xl:h-20 rounded-xl 2xl:rounded-3xl bg-blue-100 text-blue-700 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Icon
                    aria-hidden="true"
                    className="w-6 h-6 xl:w-7 xl:h-7 2xl:w-10 2xl:h-10"
                  />
                </div>

                <div className="mt-5 2xl:mt-8">
                  <p className="text-2xl sm:text-3xl 2xl:text-4xl font-bold text-gray-900 tracking-tight [overflow-wrap:anywhere]">
                    {item.value}
                  </p>

                  <h3 className="mt-2 2xl:mt-3 text-base 2xl:text-xl font-semibold text-gray-900">
                    {item.label}
                  </h3>

                  <p className="mt-2 2xl:mt-4 text-gray-600 leading-relaxed text-sm 2xl:text-lg">
                    {item.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>

        {/* SECCIÓN INFERIOR */}
        <div className="mt-10 lg:mt-14 2xl:mt-24 grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-8 2xl:gap-12 items-center">
          {/* TARJETA INSTITUCIONAL */}
          <div className="bg-gradient-to-br from-blue-600 to-blue-900 rounded-2xl xl:rounded-3xl 2xl:rounded-[36px] p-5 sm:p-6 lg:p-8 2xl:p-12 shadow-xl relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute top-0 right-0 w-60 h-60 rounded-full bg-cyan-300/20 blur-3xl pointer-events-none"
            />

            <div className="relative">
              <div className="relative w-20 h-20 xl:w-24 xl:h-24 2xl:w-30 2xl:h-30 rounded-2xl 2xl:rounded-3xl bg-white/20 border border-white/30 flex items-center justify-center overflow-hidden">
                <Image
                  src="/logo2.png"
                  alt="Logo de I.N.K Instituto New Knowledge"
                  fill
                  sizes="(min-width: 1536px) 120px, (min-width: 1280px) 96px, 80px"
                  className="object-contain p-2"
                />
              </div>

              <h3 className="mt-5 2xl:mt-8 text-2xl sm:text-3xl xl:text-4xl 2xl:text-5xl font-semibold text-white leading-tight">
                Inglés para el mundo real
              </h3>

              <p className="mt-3 2xl:mt-6 text-white/85 text-sm sm:text-base 2xl:text-lg leading-relaxed">
                Nuestro objetivo es que cada estudiante pueda comunicarse con
                confianza y desenvolverse en ámbitos nacionales e
                internacionales.
              </p>
            </div>
          </div>

          {/* BENEFICIOS */}
          <ul className="space-y-2.5 lg:space-y-3 2xl:space-y-5">
            {achievements.map((item) => (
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
