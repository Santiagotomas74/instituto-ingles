import Link from "next/link";

import {
  CheckCircle2,
  BookOpen,
  Headphones,
  MessageSquare,
  PencilLine,
  ArrowRight,
} from "lucide-react";

const methodologyItems = [
  {
    title: "Enfoque comunicativo",
    description:
      "Desde la primera clase trabajamos situaciones reales para desarrollar confianza y fluidez al hablar inglés.",
  },
  {
    title: "Clases dinámicas e interactivas",
    description:
      "Aprendemos mediante actividades interactivas, conversación, juegos y trabajo grupal.",
  },
  {
    title: "Enseñanza personalizada",
    description:
      "Los grupos reducidos permiten brindar atención personalizada y seguimiento constante durante el aprendizaje.",
  },
  {
    title: "Preparación Cambridge",
    description:
      "Nuestros programas acompañan la preparación de evaluaciones escritas y orales de inglés.",
  },
];

const skills = [
  {
    icon: MessageSquare,
    label: "Speaking",
    description: "Expresión oral",
  },
  {
    icon: Headphones,
    label: "Listening",
    description: "Comprensión auditiva",
  },
  {
    icon: BookOpen,
    label: "Reading",
    description: "Comprensión lectora",
  },
  {
    icon: PencilLine,
    label: "Writing",
    description: "Expresión escrita",
  },
];

export default function MethodologySection() {
  return (
    <section
      id="methodology"
      aria-labelledby="methodology-title"
      className="relative overflow-hidden bg-[#f8fafc] py-12 sm:py-16 lg:py-20 2xl:py-28 scroll-mt-24"
    >
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-[250px] h-[250px] lg:w-[500px] lg:h-[500px] bg-blue-100/40 rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 xl:gap-14 2xl:gap-20 items-center">
        {/* CONTENIDO */}
        <div className="min-w-0">
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-xs sm:text-sm font-semibold mb-4 2xl:mb-8">
            NUESTRA METODOLOGÍA
          </span>

          <h2
            id="methodology-title"
            className="text-3xl sm:text-4xl xl:text-5xl 2xl:text-6xl font-semibold text-gray-900 tracking-tight leading-tight"
          >
            Aprendé inglés con una{" "}
            <span className="text-blue-800">metodología comunicativa</span>
          </h2>

          <p className="mt-4 lg:mt-5 2xl:mt-8 text-base lg:text-lg 2xl:text-xl text-gray-600 leading-relaxed">
            En I.N.K trabajamos con una metodología moderna, práctica y enfocada
            en la comunicación real. Nuestro objetivo es que cada estudiante
            pueda desenvolverse con seguridad en contextos sociales, académicos
            y profesionales.
          </p>

          <ul className="mt-6 lg:mt-8 2xl:mt-14 space-y-4 lg:space-y-5 2xl:space-y-10">
            {methodologyItems.map((item) => (
              <li key={item.title} className="flex items-start gap-3 2xl:gap-5">
                <div className="w-10 h-10 2xl:w-14 2xl:h-14 rounded-xl 2xl:rounded-2xl bg-green-100 flex items-center justify-center shrink-0">
                  <CheckCircle2
                    aria-hidden="true"
                    className="w-5 h-5 2xl:w-7 2xl:h-7 text-green-600"
                  />
                </div>

                <div className="min-w-0">
                  <h3 className="text-base lg:text-lg 2xl:text-2xl font-semibold text-gray-900">
                    {item.title}
                  </h3>

                  <p className="mt-1.5 2xl:mt-3 text-sm lg:text-base 2xl:text-lg text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <Link
            href="/#levels"
            className="mt-6 2xl:mt-8 inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-blue-700 hover:underline underline-offset-4"
          >
            Conocé nuestros programas de inglés
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>

        {/* TARJETA DE HABILIDADES */}
        <div className="relative min-w-0 overflow-hidden bg-gradient-to-br from-blue-700 via-blue-800 to-blue-950 rounded-2xl xl:rounded-3xl 2xl:rounded-[32px] p-5 sm:p-6 xl:p-8 2xl:p-10 w-full shadow-xl">
          <div
            aria-hidden="true"
            className="absolute top-0 right-0 w-52 h-52 rounded-full bg-cyan-300/20 blur-3xl pointer-events-none"
          />

          <div className="relative">
            <div className="w-14 h-14 xl:w-16 xl:h-16 2xl:w-24 2xl:h-24 rounded-2xl 2xl:rounded-3xl bg-white/10 border border-white/15 flex items-center justify-center">
              <BookOpen
                aria-hidden="true"
                className="w-7 h-7 xl:w-8 xl:h-8 2xl:w-12 2xl:h-12 text-cyan-300"
              />
            </div>

            <h3 className="mt-5 2xl:mt-8 text-2xl xl:text-3xl 2xl:text-4xl font-semibold text-white leading-tight">
              Inglés para la vida real
            </h3>

            <p className="mt-3 2xl:mt-6 text-white/85 text-sm sm:text-base 2xl:text-lg leading-relaxed">
              Desarrollamos las cuatro habilidades fundamentales del idioma
              mediante experiencias reales y clases participativas.
            </p>
          </div>

          <ul className="relative mt-6 2xl:mt-12 grid grid-cols-2 gap-3 2xl:gap-4">
            {skills.map((item) => {
              const Icon = item.icon;

              return (
                <li
                  key={item.label}
                  className="min-w-0 bg-white/10 border border-white/15 rounded-xl 2xl:rounded-2xl p-3.5 sm:p-4 2xl:p-5"
                >
                  <Icon
                    aria-hidden="true"
                    className="w-6 h-6 2xl:w-7 2xl:h-7 text-cyan-300"
                  />

                  <p className="mt-3 text-white text-sm sm:text-base font-semibold">
                    {item.label}
                  </p>

                  <p className="mt-1 text-white/80 text-xs 2xl:text-sm leading-relaxed">
                    {item.description}
                  </p>
                </li>
              );
            })}
          </ul>

          {/* DATOS */}
          <div className="relative mt-6 2xl:mt-10 pt-5 2xl:pt-8 border-t border-white/15">
            <div className="grid grid-cols-2 xl:grid-cols-3 gap-4">
              <div>
                <p className="text-xl 2xl:text-2xl font-bold text-white">+15</p>

                <p className="mt-1 text-white/80 text-xs 2xl:text-sm">
                  Años enseñando
                </p>
              </div>

              <div className="min-w-0">
                <p className="text-lg 2xl:text-2xl font-bold text-white [overflow-wrap:anywhere]">
                  Cambridge
                </p>

                <p className="mt-1 text-white/80 text-xs 2xl:text-sm">
                  Preparación académica
                </p>
              </div>

              <div>
                <p className="text-xl 2xl:text-2xl font-bold text-white">
                  Online
                </p>

                <p className="mt-1 text-white/80 text-xs 2xl:text-sm">
                  Y presencial
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
