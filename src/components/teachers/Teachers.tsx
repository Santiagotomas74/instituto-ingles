import { GraduationCap, Globe, Award, Users } from "lucide-react";

const teachers = [
  {
    name: "Jazmín Trindade",
    role: "Profesora de Inglés",
  },
  {
    name: "Abril Landaida",
    role: "Profesora de Inglés",
  },
  {
    name: "Sofía Salinas",
    role: "Profesora de Inglés",
  },
  {
    name: "Marcela Barberan",
    role: "Coordinadora y Profesora",
  },
];

export default function TeachersSection() {
  return (
    <section
      id="teachers"
      aria-labelledby="teachers-title"
      className="relative overflow-hidden bg-white py-12 sm:py-16 lg:py-20 2xl:py-28 scroll-mt-24"
    >
      <div
        aria-hidden="true"
        className="absolute left-0 top-0 w-[250px] h-[250px] lg:w-[500px] lg:h-[500px] bg-blue-100/40 rounded-full blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
        <div className="text-center max-w-4xl mx-auto">
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-xs sm:text-sm font-semibold mb-4 2xl:mb-8">
            NUESTRO EQUIPO
          </span>

          <h2
            id="teachers-title"
            className="text-3xl sm:text-4xl xl:text-5xl 2xl:text-6xl font-semibold text-gray-900 leading-tight tracking-tight"
          >
            Conocé a nuestros{" "}
            <span className="text-blue-800">profesores de inglés</span>
          </h2>

          <p className="mt-4 lg:mt-5 2xl:mt-8 text-base lg:text-lg 2xl:text-xl text-gray-600 leading-relaxed">
            Nuestro equipo docente en San Miguel está comprometido con el
            aprendizaje, la motivación y el crecimiento académico de cada
            estudiante.
          </p>
        </div>

        {/* PROFESORES */}
        <ul className="mt-8 lg:mt-12 2xl:mt-20 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5 2xl:gap-8 items-stretch">
          {teachers.map((teacher) => (
            <li
              key={teacher.name}
              className="group min-w-0 flex flex-col bg-[#f8fafc] rounded-2xl 2xl:rounded-[30px] p-5 xl:p-6 2xl:p-8 border border-gray-200 hover:shadow-xl motion-safe:hover:-translate-y-1 transition-all duration-300"
            >
              {/* AVATAR */}
              <div
                aria-hidden="true"
                className="w-14 h-14 xl:w-16 xl:h-16 2xl:w-24 2xl:h-24 rounded-2xl 2xl:rounded-3xl bg-gradient-to-br from-blue-600 to-blue-900 flex items-center justify-center text-white text-2xl 2xl:text-3xl font-semibold shadow-md"
              >
                {teacher.name.charAt(0)}
              </div>

              {/* INFORMACIÓN */}
              <div className="mt-4 2xl:mt-8 flex-1">
                <h3 className="text-lg xl:text-xl 2xl:text-2xl font-semibold text-gray-900 leading-snug">
                  {teacher.name}
                </h3>

                <p className="mt-2 text-blue-700 text-sm 2xl:text-base font-medium">
                  {teacher.role}
                </p>

                <p className="mt-3 2xl:mt-5 text-gray-600 leading-relaxed text-sm 2xl:text-base">
                  Parte del equipo docente de I.N.K, dedicado a acompañar el
                  aprendizaje del idioma inglés en diferentes edades y niveles.
                </p>
              </div>

              {/* ICONOS DECORATIVOS */}
              <div
                aria-hidden="true"
                className="mt-5 2xl:mt-8 flex items-center gap-2 2xl:gap-3"
              >
                {[GraduationCap, Globe, Award].map((Icon, index) => (
                  <div
                    key={index}
                    className="w-9 h-9 2xl:w-12 2xl:h-12 rounded-lg 2xl:rounded-xl bg-white border border-gray-200 flex items-center justify-center"
                  >
                    <Icon className="w-4 h-4 2xl:w-6 2xl:h-6 text-blue-700" />
                  </div>
                ))}
              </div>
            </li>
          ))}
        </ul>

        {/* BANNER */}
        <div className="mt-10 lg:mt-14 2xl:mt-24 bg-gradient-to-r from-blue-700 via-blue-800 to-blue-950 rounded-2xl xl:rounded-3xl 2xl:rounded-[36px] p-5 sm:p-6 lg:p-8 2xl:p-12 shadow-xl relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute right-0 top-0 w-72 h-72 rounded-full bg-cyan-300/20 blur-3xl pointer-events-none"
          />

          <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 2xl:gap-10">
            <div className="max-w-3xl min-w-0">
              <div className="w-12 h-12 2xl:w-20 2xl:h-20 rounded-xl 2xl:rounded-3xl bg-white/10 border border-white/15 flex items-center justify-center">
                <Users
                  aria-hidden="true"
                  className="w-6 h-6 2xl:w-10 2xl:h-10 text-cyan-300"
                />
              </div>

              <h3 className="mt-4 2xl:mt-8 text-2xl sm:text-3xl xl:text-4xl 2xl:text-5xl font-semibold text-white leading-tight">
                Un equipo comprometido con tu crecimiento
              </h3>

              <p className="mt-3 2xl:mt-6 text-white/85 text-sm sm:text-base 2xl:text-lg leading-relaxed">
                Nuestros docentes acompañan a cada estudiante para desarrollar
                confianza, comunicación y seguridad en inglés.
              </p>
            </div>

            <div className="w-full lg:w-auto lg:shrink-0 bg-white/10 border border-white/15 rounded-xl 2xl:rounded-3xl px-5 py-4 2xl:px-10 2xl:py-8">
              <p className="text-3xl 2xl:text-5xl font-bold text-white">+15</p>

              <p className="mt-2 text-white/85 text-sm 2xl:text-lg">
                Años formando estudiantes
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
