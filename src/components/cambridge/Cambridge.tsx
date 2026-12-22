import Link from "next/link";

import {
  Award,
  FileCheck,
  GraduationCap,
  Globe,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const benefits = [
  "Preparación para exámenes escritos y orales de inglés.",
  "Orientación hacia certificaciones reconocidas internacionalmente.",
  "Preparación integral durante todo el año.",
  "Seguimiento personalizado para cada estudiante.",
];

const certifications = [
  {
    icon: GraduationCap,
    title: "Evaluaciones escritas y orales",
    description:
      "Preparación siguiendo estándares internacionales de enseñanza del inglés.",
  },
  {
    icon: FileCheck,
    title: "Certificaciones de inglés",
    description:
      "Acompañamiento durante el proceso de evaluación y certificación.",
  },
  {
    icon: Globe,
    title: "Reconocimiento internacional",
    description:
      "Preparación para certificaciones reconocidas en diferentes ámbitos académicos y profesionales.",
  },
  {
    icon: Award,
    title: "Preparación integral",
    description:
      "Entrenamiento continuo para desarrollar seguridad, fluidez y precisión.",
  },
];

export default function CambridgeSection() {
  return (
    <section
      id="cambridge"
      aria-labelledby="cambridge-title"
      className="relative overflow-hidden bg-white py-12 sm:py-16 lg:py-20 2xl:py-28 scroll-mt-24"
    >
      <div
        aria-hidden="true"
        className="absolute left-0 top-0 w-[250px] h-[250px] lg:w-[500px] lg:h-[500px] bg-blue-100/40 rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 xl:gap-14 2xl:gap-20 items-center">
        {/* INFORMACIÓN */}
        <div className="min-w-0">
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-xs sm:text-sm font-semibold mb-4 2xl:mb-8">
            CERTIFICACIONES CAMBRIDGE
          </span>

          <h2
            id="cambridge-title"
            className="text-3xl sm:text-4xl xl:text-5xl 2xl:text-6xl font-semibold text-gray-900 leading-tight tracking-tight"
          >
            Preparación de exámenes{" "}
            <span className="text-blue-800">Cambridge en San Miguel</span>
          </h2>

          <p className="mt-4 lg:mt-5 2xl:mt-8 text-base lg:text-lg 2xl:text-xl text-gray-600 leading-relaxed">
            En I.N.K Instituto de Inglés acompañamos a nuestros estudiantes
            durante su preparación para exámenes Cambridge, desarrollando las
            habilidades necesarias para avanzar en su formación académica.
          </p>

          <p className="mt-4 2xl:mt-6 text-sm sm:text-base 2xl:text-lg text-gray-600 leading-relaxed">
            Realizamos evaluaciones escritas y orales en nuestra sede de San
            Miguel, ofreciendo un entorno cómodo y profesional para nuestros
            estudiantes.
          </p>

          {/* BENEFICIOS */}
          <ul className="mt-6 lg:mt-8 2xl:mt-12 space-y-3 2xl:space-y-6">
            {benefits.map((item) => (
              <li key={item} className="flex items-center gap-3 2xl:gap-4">
                <div className="w-8 h-8 2xl:w-10 2xl:h-10 rounded-lg 2xl:rounded-xl bg-green-100 flex items-center justify-center shrink-0">
                  <CheckCircle2
                    aria-hidden="true"
                    className="w-4 h-4 2xl:w-5 2xl:h-5 text-green-600"
                  />
                </div>

                <p className="text-sm lg:text-base 2xl:text-lg text-gray-700 leading-relaxed">
                  {item}
                </p>
              </li>
            ))}
          </ul>

          <Link
            href="/inscriptions"
            className="mt-6 2xl:mt-8 inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-blue-700 hover:text-blue-900 hover:underline underline-offset-4"
          >
            Consultá por la preparación Cambridge
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>

        {/* TARJETA PRINCIPAL */}
        <div className="relative min-w-0 overflow-hidden rounded-2xl xl:rounded-3xl 2xl:rounded-[36px] bg-gradient-to-br from-red-600 via-red-800 to-red-900 p-5 sm:p-6 xl:p-8 2xl:p-10 shadow-xl">
          <div
            aria-hidden="true"
            className="absolute top-0 right-0 w-56 h-56 rounded-full bg-cyan-300/20 blur-3xl pointer-events-none"
          />

          <div className="relative">
            <div className="w-14 h-14 xl:w-16 xl:h-16 2xl:w-24 2xl:h-24 rounded-2xl 2xl:rounded-3xl bg-white/20 border border-white/10 flex items-center justify-center">
              <Award
                aria-hidden="true"
                className="w-7 h-7 xl:w-8 xl:h-8 2xl:w-12 2xl:h-12 text-yellow-300"
              />
            </div>

            <h3 className="mt-5 2xl:mt-8 text-2xl xl:text-3xl 2xl:text-4xl font-semibold text-white leading-tight">
              Certificaciones internacionales de inglés
            </h3>

            <p className="mt-3 2xl:mt-6 text-sm sm:text-base 2xl:text-lg text-white/90 leading-relaxed">
              Prepará tu inglés para alcanzar objetivos académicos,
              profesionales y oportunidades internacionales.
            </p>
          </div>

          {/* CARACTERÍSTICAS */}
          <ul className="relative mt-6 2xl:mt-12 grid grid-cols-1 sm:grid-cols-2 gap-3 2xl:gap-4">
            {certifications.map((item) => {
              const Icon = item.icon;

              return (
                <li
                  key={item.title}
                  className="min-w-0 bg-white/15 border border-white/15 rounded-xl 2xl:rounded-2xl p-4 2xl:p-5"
                >
                  <Icon
                    aria-hidden="true"
                    className="w-6 h-6 2xl:w-8 2xl:h-8 text-cyan-300"
                  />

                  <h4 className="mt-3 2xl:mt-4 text-white text-sm 2xl:text-lg font-semibold">
                    {item.title}
                  </h4>

                  <p className="mt-2 text-white/85 text-xs sm:text-sm leading-relaxed">
                    {item.description}
                  </p>
                </li>
              );
            })}
          </ul>

          {/* INFORMACIÓN FINAL */}
          <div className="relative mt-6 2xl:mt-10 pt-5 border-t border-white/20 grid grid-cols-2 gap-4">
            <div className="min-w-0">
              <p className="text-lg sm:text-xl 2xl:text-3xl font-bold text-white [overflow-wrap:anywhere]">
                Cambridge
              </p>

              <p className="mt-1 text-white/85 text-xs sm:text-sm">
                Preparación académica
              </p>
            </div>

            <div className="min-w-0">
              <p className="text-lg sm:text-xl 2xl:text-3xl font-bold text-white [overflow-wrap:anywhere]">
                Internacional
              </p>

              <p className="mt-1 text-white/85 text-xs sm:text-sm">
                Reconocimiento global
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
