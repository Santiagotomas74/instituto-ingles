import Link from "next/link";

import {
  GraduationCap,
  Globe,
  Users,
  BadgeCheck,
  ArrowRight,
  MapPin,
} from "lucide-react";

const features = [
  {
    icon: GraduationCap,
    title: "Metodología moderna",
    description:
      "Clases de inglés dinámicas, prácticas y enfocadas en situaciones reales para desarrollar la comunicación de forma natural.",
  },
  {
    icon: Users,
    title: "Grupos reducidos",
    description:
      "Seguimiento personalizado para potenciar el aprendizaje, la confianza y la participación de cada estudiante.",
  },
  {
    icon: Globe,
    title: "Preparación Cambridge",
    description:
      "Programas de enseñanza orientados a la preparación de exámenes internacionales Cambridge.",
  },
  {
    icon: BadgeCheck,
    title: "Trayectoria desde 2010",
    description:
      "Más de 15 años enseñando inglés a niños, adolescentes y adultos en San Miguel, Buenos Aires.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="
        relative
        overflow-hidden
        bg-white
        py-12
        sm:py-16
        lg:py-20
        2xl:py-28
        scroll-mt-24
      "
    >
      {/* ========================================= */}
      {/* DECORACIÓN DE FONDO */}
      {/* ========================================= */}

      <div
        aria-hidden="true"
        className="
          absolute
          top-0
          left-0
          w-[250px]
          h-[250px]
          lg:w-[400px]
          lg:h-[400px]
          bg-blue-100/40
          rounded-full
          blur-3xl
          pointer-events-none
        "
      />

      {/* ========================================= */}
      {/* CONTENEDOR PRINCIPAL */}
      {/* ========================================= */}

      <div
        className="
          relative
          z-10
          w-full
          max-w-7xl
          mx-auto
          px-4
          sm:px-6
          lg:px-8
        "
      >
        <div
          className="
            grid
            grid-cols-1
            lg:grid-cols-2
            gap-10
            lg:gap-10
            xl:gap-14
            2xl:gap-20
            items-center
          "
        >
          {/* ========================================= */}
          {/* CONTENIDO INSTITUCIONAL */}
          {/* ========================================= */}

          <div className="min-w-0">
            {/* IDENTIFICADOR */}

            <div
              className="
                inline-flex
                items-center
                gap-2
                px-3.5
                py-2
                rounded-full
                bg-blue-100
                text-blue-800
                text-xs
                sm:text-sm
                font-semibold
                mb-4
                lg:mb-5
                2xl:mb-8
              "
            >
              <MapPin size={15} aria-hidden="true" />
              SOBRE NOSOTROS
            </div>

            {/* ========================================= */}
            {/* H2 PRINCIPAL - SEO LOCAL */}
            {/* ========================================= */}

            <h2
              id="about-title"
              className="
                text-3xl
                sm:text-4xl
                lg:text-[40px]
                xl:text-5xl
                2xl:text-6xl
                font-semibold
                text-slate-900
                tracking-tight
                leading-tight
              "
            >
              Tu instituto de inglés en{" "}
              <span className="text-blue-800">San Miguel</span> desde 2010
            </h2>

            {/* FRASE INSTITUCIONAL */}

            <p
              className="
                mt-3
                lg:mt-4
                text-base
                lg:text-lg
                2xl:text-xl
                font-medium
                text-slate-700
              "
            >
              Más que un instituto, una experiencia de aprendizaje.
            </p>

            {/* ========================================= */}
            {/* DESCRIPCIÓN INSTITUCIONAL */}
            {/* ========================================= */}

            <p
              className="
                mt-4
                lg:mt-5
                2xl:mt-7
                text-sm
                sm:text-base
                2xl:text-lg
                text-slate-600
                leading-relaxed
              "
            >
              En{" "}
              <strong className="font-semibold text-slate-800">
                I.N.K Instituto New Knowledge
              </strong>
              , enseñamos inglés desde el año 2010 en San Miguel, Buenos Aires,
              con una metodología moderna, dinámica y enfocada en la
              comunicación real.
            </p>

            <p
              className="
                mt-3
                lg:mt-4
                2xl:mt-5
                text-sm
                sm:text-base
                2xl:text-lg
                text-slate-600
                leading-relaxed
              "
            >
              Ofrecemos cursos de inglés para niños, adolescentes y adultos,
              clases presenciales y online, preparación para exámenes
              internacionales Cambridge y programas orientados a diferentes
              profesiones.
            </p>

            <p
              className="
                mt-3
                lg:mt-4
                2xl:mt-5
                text-sm
                sm:text-base
                2xl:text-lg
                text-slate-600
                leading-relaxed
              "
            >
              Nuestro objetivo es acompañar a cada estudiante durante su
              formación, ayudándolo a desarrollar las habilidades necesarias
              para utilizar el inglés en su vida cotidiana, académica y
              profesional.
            </p>

            {/* ========================================= */}
            {/* TRAYECTORIA Y CERTIFICACIONES */}
            {/* ========================================= */}

            <div
              className="
                grid
                grid-cols-2
                gap-2.5
                sm:gap-4
                2xl:gap-5
                mt-6
                lg:mt-7
                2xl:mt-10
              "
            >
              {/* EXPERIENCIA */}

              <div
                className="
                  min-w-0
                  bg-[#f7f9fc]
                  rounded-xl
                  lg:rounded-2xl
                  2xl:rounded-3xl
                  p-3.5
                  sm:p-4
                  lg:p-5
                  2xl:p-6
                  border
                  border-slate-200
                "
              >
                <p
                  className="
                    text-2xl
                    sm:text-3xl
                    2xl:text-4xl
                    font-bold
                    text-red-700
                    tracking-tight
                  "
                >
                  +15 años
                </p>

                <p
                  className="
                    mt-1.5
                    text-xs
                    sm:text-sm
                    2xl:text-base
                    text-slate-600
                    leading-relaxed
                  "
                >
                  Enseñando inglés desde 2010
                </p>
              </div>

              {/* CAMBRIDGE */}

              <div
                className="
                  min-w-0
                  bg-[#f7f9fc]
                  rounded-xl
                  lg:rounded-2xl
                  2xl:rounded-3xl
                  p-3.5
                  sm:p-4
                  lg:p-5
                  2xl:p-6
                  border
                  border-slate-200
                "
              >
                <p
                  className="
                    text-lg
                    sm:text-2xl
                    xl:text-3xl
                    2xl:text-4xl
                    font-bold
                    text-red-700
                    tracking-tight
                    [overflow-wrap:anywhere]
                  "
                >
                  Cambridge
                </p>

                <p
                  className="
                    mt-1.5
                    text-xs
                    sm:text-sm
                    2xl:text-base
                    text-slate-600
                    leading-relaxed
                  "
                >
                  Preparación para exámenes internacionales
                </p>
              </div>
            </div>

            {/* ========================================= */}
            {/* ENLACE INTERNO */}
            {/* ========================================= */}

            <Link
              href="/#levels"
              className="
                mt-5
                lg:mt-6
                2xl:mt-8
                inline-flex
                items-center
                gap-2
                text-sm
                2xl:text-base
                font-semibold
                text-blue-700
                hover:text-blue-900
                hover:underline
                underline-offset-4
                transition-colors
                group
              "
            >
              Conocé nuestros cursos de inglés
              <ArrowRight
                size={17}
                aria-hidden="true"
                className="
                  shrink-0
                  motion-safe:transition-transform
                  motion-safe:group-hover:translate-x-1
                "
              />
            </Link>
          </div>

          {/* ========================================= */}
          {/* CARACTERÍSTICAS DEL INSTITUTO */}
          {/* ========================================= */}

          <ul
            aria-label="Características de nuestro instituto de inglés"
            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              gap-3
              sm:gap-4
              xl:gap-5
              2xl:gap-6
              items-stretch
            "
          >
            {features.map((item) => {
              const Icon = item.icon;

              return (
                <li
                  key={item.title}
                  className="
                    group
                    min-w-0
                    h-full
                    flex
                    flex-col
                    bg-[#f7f9fc]
                    rounded-2xl
                    2xl:rounded-3xl
                    p-4
                    sm:p-5
                    xl:p-6
                    2xl:p-8
                    border
                    border-slate-200
                    hover:bg-white
                    hover:border-blue-200
                    hover:shadow-lg
                    motion-safe:hover:-translate-y-1
                    transition-all
                    duration-300
                  "
                >
                  {/* ICONO */}

                  <div
                    className="
                      w-11
                      h-11
                      xl:w-12
                      xl:h-12
                      2xl:w-16
                      2xl:h-16
                      rounded-xl
                      2xl:rounded-2xl
                      bg-blue-100
                      text-blue-700
                      flex
                      items-center
                      justify-center
                      shrink-0
                      motion-safe:group-hover:scale-105
                      transition-transform
                    "
                  >
                    <Icon
                      aria-hidden="true"
                      className="
                        w-5
                        h-5
                        xl:w-6
                        xl:h-6
                        2xl:w-[30px]
                        2xl:h-[30px]
                      "
                    />
                  </div>

                  {/* CONTENIDO */}

                  <div
                    className="
                      mt-3
                      xl:mt-4
                      2xl:mt-6
                    "
                  >
                    <h3
                      className="
                        text-base
                        xl:text-lg
                        2xl:text-2xl
                        font-semibold
                        text-slate-900
                        leading-snug
                      "
                    >
                      {item.title}
                    </h3>

                    <p
                      className="
                        mt-2
                        2xl:mt-4
                        text-sm
                        2xl:text-base
                        text-slate-600
                        leading-relaxed
                      "
                    >
                      {item.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
