import LondonHeroSlider from "./LondonHeroSlider";
import Link from "next/link";

const features = [
  "Cursos para todas las edades",
  "Modalidad presencial y online",
  "Grupos reducidos",
  "Preparación Cambridge",
];

const programs = [
  "Cursos regulares e intensivos de inglés",
  "Inglés para profesionales",
  "Conversación y apoyo escolar",
  "Exámenes en sede propia",
];

export default function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="
        relative
        overflow-hidden
        w-full
        min-h-screen md:min-h-[750px]
        flex
        items-center
        py-20
        md:py-0
      "
    >
      {/* ========================================= */}
      {/* SLIDER DE FONDO */}
      {/* ========================================= */}

      <LondonHeroSlider />

      {/* ========================================= */}
      {/* CONTENIDO PRINCIPAL */}
      {/* ========================================= */}

      <div
        className="
          w-full
          max-w-7xl
          mx-auto
          px-4
          sm:px-6
          relative
          z-10
          grid
          grid-cols-1
          lg:grid-cols-2
          gap-10
          xl:gap-16
          items-center
        "
      >
        {/* ========================================= */}
        {/* CONTENIDO IZQUIERDO */}
        {/* ========================================= */}

        <div className="max-w-3xl min-w-0">
          {/* IDENTIDAD INSTITUCIONAL */}

          <div
            className="
              inline-flex
              items-center
              gap-2
              px-3.5
              py-2
              sm:px-4
              rounded-full
              bg-white/10
              border
              border-white/20
              backdrop-blur-sm
              text-white/90
              text-xs
              sm:text-sm
              font-medium
              mb-1
            "
          >
            I.N.K · Instituto de Inglés en San Miguel desde 2010
          </div>

          {/* ========================================= */}
          {/* H1 PRINCIPAL - SEO */}
          {/* ========================================= */}

          <h1
            id="hero-title"
            className="
              mt-4
              text-white
              text-3xl
              sm:text-4xl
              md:text-5xl
              font-light
              leading-tight
              tracking-tight
            "
          >
            Aprendé inglés en San Miguel con
            <span className="font-semibold text-yellow-300">
              {" "}
              certificación Cambridge
            </span>
          </h1>

          {/* ========================================= */}
          {/* DESCRIPCIÓN PRINCIPAL */}
          {/* ========================================= */}

          <p
            className="
              mt-4
              text-white/90
              text-base
              sm:text-lg
              leading-relaxed
              max-w-2xl
            "
          >
            En I.N.K Instituto New Knowledge ofrecemos cursos de inglés para
            niños, adolescentes y adultos en San Miguel, Buenos Aires. Aprendé
            con clases dinámicas, grupos reducidos, profesores especializados y
            preparación para exámenes Cambridge, en modalidad presencial y
            online.
          </p>

          {/* ========================================= */}
          {/* CARACTERÍSTICAS */}
          {/* ========================================= */}

          <ul
            aria-label="Características de nuestros cursos de inglés"
            className="
              mt-6
              md:mt-8
              flex
              flex-wrap
              gap-2
              md:gap-3
            "
          >
            {features.map((item) => (
              <li
                key={item}
                className="
                  px-3
                  py-1.5
                  md:px-4
                  md:py-2
                  rounded-full
                  bg-white/10
                  border
                  border-white/10
                  text-white/90
                  text-xs
                  md:text-sm
                  backdrop-blur-sm
                "
              >
                {item}
              </li>
            ))}
          </ul>

          {/* ========================================= */}
          {/* BOTONES DE ACCIÓN */}
          {/* ========================================= */}

          <div
            className="
              flex
              flex-col
              sm:flex-row
              items-stretch
              sm:items-center
              gap-3
              md:gap-4
              mt-8
              xl:mt-12
            "
          >
            {/* INFORMACIÓN SOBRE LOS CURSOS */}

            <Link
              href="/inscriptions"
              className="
                w-full
                sm:w-auto
                inline-flex
                items-center
                justify-center
                text-center
                bg-white
                text-blue-800
                px-5
                py-3
                xl:px-8
                xl:py-4
                rounded-xl
                text-sm
                sm:text-base
                xl:text-lg
                font-semibold
                hover:bg-blue-50
                transition
                shadow-2xl
                motion-safe:hover:scale-[1.02]
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-yellow-300
              "
            >
              Quiero recibir información
            </Link>

            {/* PROGRAMAS DE INGLÉS */}

            <Link
              href="/#levels"
              className="
                w-full
                sm:w-auto
                inline-flex
                items-center
                justify-center
                text-center
                border
                border-white/30
                bg-white/5
                backdrop-blur-sm
                text-white
                px-5
                py-3
                xl:px-8
                xl:py-4
                rounded-xl
                text-sm
                sm:text-base
                xl:text-lg
                font-medium
                hover:bg-white
                hover:text-blue-800
                transition
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-yellow-300
              "
            >
              Ver cursos de inglés
            </Link>
          </div>
        </div>

        {/* ========================================= */}
        {/* TARJETA INFORMATIVA DERECHA */}
        {/* ========================================= */}

        <div
          className="
            hidden
            lg:flex
            justify-end
            min-w-0
          "
        >
          <div
            className="
              w-full
              max-w-md
              rounded-3xl
              bg-white/10
              border
              border-white/20
              backdrop-blur-xl
              p-6
              xl:p-8
              shadow-2xl
            "
          >
            <div className="space-y-5 xl:space-y-6">
              {/* ENCABEZADO */}

              <div>
                <p className="text-yellow-300 text-sm font-medium">
                  I.N.K Instituto New Knowledge
                </p>

                <h2
                  className="
                    text-white
                    text-2xl
                    xl:text-3xl
                    font-semibold
                    mt-2
                  "
                >
                  Inglés para el mundo real
                </h2>
              </div>

              {/* PROGRAMAS */}

              <ul
                aria-label="Programas de enseñanza de inglés"
                className="space-y-3 xl:space-y-4"
              >
                {programs.map((item) => (
                  <li
                    key={item}
                    className="
                      flex
                      items-start
                      gap-2.5
                      text-white/90
                      text-sm
                      xl:text-[15px]
                    "
                  >
                    <span
                      aria-hidden="true"
                      className="text-yellow-300 shrink-0"
                    >
                      ✔
                    </span>

                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* EXPERIENCIA Y CERTIFICACIONES */}

              <div
                className="
                  pt-5
                  xl:pt-6
                  border-t
                  border-white/10
                  grid
                  grid-cols-2
                  gap-4
                "
              >
                <div>
                  <p
                    className="
                      text-white
                      text-xl
                      xl:text-2xl
                      font-bold
                    "
                  >
                    +15 años
                  </p>

                  <span className="text-white/80 text-xs xl:text-sm">
                    Enseñando inglés
                  </span>
                </div>

                <div>
                  <p
                    className="
                      text-white
                      text-xl
                      xl:text-2xl
                      font-bold
                    "
                  >
                    Cambridge
                  </p>

                  <span className="text-white/80 text-xs xl:text-sm">
                    Certificaciones oficiales
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
