import { Star, Quote, MessageCircle } from "lucide-react";

const testimonials = [
  {
    name: "Jorge Batberan",
    text: "Excelente Instituto, buen nivel de enseñanza para todas las edades, totalmente recomendable 100 x 100..",
  },
  {
    name: "Luis F Inostroza",
    text: "Muy buen lugar calidad/precio para estudiar ingles, recomiendo este lugar para los chicos, adolescentes y adultos que deseen aprender este idioma universal.",
  },
  {
    name: "Catalino Matto",
    text: "Todo perfecto.",
  },
];

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="relative overflow-hidden bg-white py-12 sm:py-16 lg:py-20 2xl:py-28 scroll-mt-24"
    >
      <div
        aria-hidden="true"
        className="absolute right-0 top-0 w-[250px] h-[250px] lg:w-[500px] lg:h-[500px] bg-blue-100/40 rounded-full blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
        <div className="text-center max-w-4xl mx-auto">
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-xs sm:text-sm font-semibold mb-4 2xl:mb-8">
            TESTIMONIOS
          </span>

          <h2
            id="testimonials-title"
            className="text-3xl sm:text-4xl xl:text-5xl 2xl:text-6xl font-semibold text-gray-900 tracking-tight leading-tight"
          >
            Opiniones de nuestros{" "}
            <span className="text-blue-800">estudiantes y familias</span>
          </h2>

          <p className="mt-4 lg:mt-5 2xl:mt-8 text-base lg:text-lg 2xl:text-xl text-gray-600 leading-relaxed">
            Conocé las experiencias de quienes forman parte de la comunidad de
            I.N.K Instituto de Inglés en San Miguel.
          </p>
        </div>

        {/* TESTIMONIOS */}
        <div className="mt-8 lg:mt-12 2xl:mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5 2xl:gap-8 items-stretch">
          {testimonials.map((item) => (
            <figure
              key={item.name}
              className="relative min-w-0 flex flex-col bg-[#f8fafc] rounded-2xl 2xl:rounded-[32px] p-5 xl:p-6 2xl:p-10 border border-gray-200 hover:shadow-xl motion-safe:hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-11 h-11 2xl:w-16 2xl:h-16 rounded-xl 2xl:rounded-2xl bg-blue-100 flex items-center justify-center">
                <Quote
                  aria-hidden="true"
                  className="w-5 h-5 2xl:w-8 2xl:h-8 text-blue-700"
                />
              </div>

              {/* OPINIÓN */}
              <blockquote className="mt-5 2xl:mt-8 flex-1">
                <p className="text-gray-700 text-sm sm:text-base 2xl:text-lg leading-relaxed">
                  “{item.text}”
                </p>
              </blockquote>

              {/* AUTOR */}
              <figcaption className="mt-6 2xl:mt-10 pt-4 border-t border-gray-200 flex items-center gap-3 2xl:gap-4">
                <div
                  aria-hidden="true"
                  className="w-11 h-11 2xl:w-16 2xl:h-16 rounded-xl 2xl:rounded-2xl bg-gradient-to-br from-blue-600 to-blue-900 flex items-center justify-center text-white text-base 2xl:text-xl font-semibold shrink-0"
                >
                  {item.name.charAt(0)}
                </div>

                <p className="min-w-0 text-sm sm:text-base 2xl:text-xl font-semibold text-gray-900">
                  {item.name}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* BANNER */}
        <div className="mt-10 lg:mt-14 2xl:mt-24 relative overflow-hidden rounded-2xl xl:rounded-3xl 2xl:rounded-[36px] bg-gradient-to-br from-red-600 via-red-800 to-red-900 p-5 sm:p-6 lg:p-8 2xl:p-12 shadow-xl">
          <div
            aria-hidden="true"
            className="absolute top-0 right-0 w-72 h-72 rounded-full bg-cyan-300/20 blur-3xl pointer-events-none"
          />

          <div className="relative flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 2xl:gap-10">
            <div className="max-w-3xl">
              <div className="w-12 h-12 2xl:w-20 2xl:h-20 rounded-xl 2xl:rounded-3xl bg-white/10 border border-white/15 flex items-center justify-center">
                <MessageCircle
                  aria-hidden="true"
                  className="w-6 h-6 2xl:w-10 2xl:h-10 text-cyan-300"
                />
              </div>

              <h3 className="mt-4 2xl:mt-8 text-2xl sm:text-3xl xl:text-4xl 2xl:text-5xl font-semibold text-white leading-tight">
                Aprender inglés transforma oportunidades
              </h3>

              <p className="mt-3 2xl:mt-6 text-white/85 text-sm sm:text-base 2xl:text-lg leading-relaxed">
                Cada estudiante vive una experiencia única de aprendizaje
                acompañada por un equipo comprometido y cercano.
              </p>
            </div>

            {/* VALORACIÓN */}
            <div className="w-full lg:w-auto lg:shrink-0 bg-white/10 border border-white/15 rounded-xl 2xl:rounded-3xl px-5 py-4 2xl:px-10 2xl:py-8">
              <div className="flex items-center gap-2">
                <p className="text-3xl 2xl:text-5xl font-bold text-white">
                  4,8
                </p>

                <Star
                  aria-hidden="true"
                  className="w-6 h-6 2xl:w-9 2xl:h-9 fill-yellow-400 text-yellow-400"
                />
              </div>

              <p className="mt-2 text-white/85 text-sm 2xl:text-lg">
                Experiencias positivas
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
