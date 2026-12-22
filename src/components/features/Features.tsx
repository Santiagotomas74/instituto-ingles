import Link from "next/link";

import {
  Users,
  Clock3,
  BadgeCheck,
  BookOpen,
  GraduationCap,
  Globe,
  MonitorSmartphone,
  MessageCircleMore,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Clases en grupos reducidos",
    description:
      "Aprendé inglés con atención personalizada, participación activa y acompañamiento durante cada etapa de tu formación.",
  },
  {
    icon: Clock3,
    title: "Horarios flexibles",
    description:
      "Opciones de cursada por la mañana, tarde y noche para niños, adolescentes y adultos.",
  },
  {
    icon: BadgeCheck,
    title: "Preparación Cambridge",
    description:
      "Programas orientados a la preparación de exámenes de inglés y certificaciones internacionales Cambridge.",
  },
  {
    icon: BookOpen,
    title: "Material didáctico actualizado",
    description:
      "Libros, ejercicios y recursos digitales interactivos para complementar el aprendizaje dentro y fuera del aula.",
  },
  {
    icon: GraduationCap,
    title: "Profesores de inglés capacitados",
    description:
      "Equipo docente con experiencia y formación en la enseñanza del idioma inglés para diferentes edades y niveles.",
  },
  {
    icon: Globe,
    title: "Inglés para la vida real",
    description:
      "Desarrollá habilidades para comunicarte en inglés durante viajes, estudios y situaciones profesionales.",
  },
  {
    icon: MonitorSmartphone,
    title: "Clases online y presenciales",
    description:
      "Elegí entre estudiar inglés en nuestra sede de San Miguel o acceder a tus clases de manera online.",
  },
  {
    icon: MessageCircleMore,
    title: "Enfoque comunicativo",
    description:
      "Desarrollamos la expresión oral, comprensión auditiva, lectura y escritura desde el inicio.",
  },
];

export default function FeaturesSection() {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="bg-[#f8fafc] py-12 sm:py-16 lg:py-20 2xl:py-24 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
        <div className="text-center mb-8 lg:mb-12 2xl:mb-16">
          <span className="inline-flex items-center rounded-full bg-blue-100 px-4 py-2 text-xs sm:text-sm font-medium text-blue-700">
            ¿Por qué elegir I.N.K?
          </span>

          <h2
            id="features-title"
            className="mt-4 lg:mt-5 text-3xl sm:text-4xl xl:text-5xl 2xl:text-6xl font-semibold tracking-tight text-gray-900 leading-tight"
          >
            Una experiencia moderna para{" "}
            <span className="text-blue-800">aprender inglés</span>
          </h2>

          <p className="mt-4 lg:mt-5 max-w-3xl mx-auto text-base lg:text-lg 2xl:text-xl leading-relaxed text-gray-600">
            En I.N.K combinamos clases de inglés presenciales y online,
            tecnología y acompañamiento personalizado para que cada estudiante
            avance con confianza.
          </p>
        </div>

        {/* CARACTERÍSTICAS */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 xl:gap-5 2xl:gap-7 items-stretch">
          {features.map((item) => {
            const Icon = item.icon;

            return (
              <li
                key={item.title}
                className="group relative min-w-0 flex flex-col overflow-hidden bg-white border border-gray-200 rounded-2xl 2xl:rounded-3xl p-4 sm:p-5 xl:p-6 2xl:p-8 shadow-sm hover:shadow-xl hover:border-blue-200 motion-safe:hover:-translate-y-1 transition-all duration-300"
              >
                {/* GLOW */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-br from-blue-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                />

                {/* ICONO */}
                <div className="relative w-11 h-11 xl:w-12 xl:h-12 2xl:w-16 2xl:h-16 rounded-xl 2xl:rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0 motion-safe:group-hover:scale-105 transition-transform">
                  <Icon
                    aria-hidden="true"
                    className="w-5 h-5 xl:w-6 xl:h-6 2xl:w-8 2xl:h-8"
                  />
                </div>

                {/* CONTENIDO */}
                <div className="relative mt-4 2xl:mt-7 flex-1">
                  <h3 className="text-base xl:text-lg 2xl:text-2xl font-semibold text-gray-900 leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-2 2xl:mt-4 text-sm 2xl:text-[17px] text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* LÍNEA DECORATIVA */}
                <div
                  aria-hidden="true"
                  className="relative mt-5 2xl:mt-8 h-[3px] w-9 2xl:w-12 rounded-full bg-red-600"
                />
              </li>
            );
          })}
        </ul>

        {/* ENLACE INTERNO */}
        <div className="mt-8 lg:mt-10 text-center">
          <Link
            href="/#levels"
            className="group inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-blue-700 hover:text-blue-900 hover:underline underline-offset-4"
          >
            Descubrí nuestros cursos de inglés
            <ArrowRight
              size={18}
              aria-hidden="true"
              className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
