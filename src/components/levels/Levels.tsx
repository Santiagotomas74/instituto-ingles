"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import LevelModal from "./LevelModal";

const levels = [
  {
    level: "Kids",
    duration: "Desde 4 años",
    title: "Inglés para niños",
    description:
      "Cursos de inglés para niños desde los 4 años, con juegos, canciones y actividades que desarrollan la comunicación y la confianza desde pequeños.",
    color: "from-pink-500 to-rose-500",

    details: {
      subtitle: "Aprendizaje temprano con metodología Cambridge",
      content: `
• Pre Kinder: niños de 4 y 5 años.

• Kinder A: alumnos que cursan 1° grado.

• Kinder B: alumnos que cursan 2° grado.

Durante esta etapa el aprendizaje se realiza de forma activa y didáctica mediante canciones, juegos, actividades orales y materiales especialmente diseñados para su edad.

Las actividades incluyen:
- Identificación de imágenes y palabras.
- Juegos interactivos.
- Actividades de unir, pegar y relacionar.
- Expresión oral guiada.

Los alumnos rinden una evaluación final oral en un entorno habitual de clase. La evaluación es observada por un docente especializado del Instituto Cambridge, quien determina la calificación final.

Además, todos los años participan de salidas educativas y obras de teatro en inglés que complementan su aprendizaje.
      `,
    },
  },

  {
    level: "Teens",
    duration: "Programa Cambridge",
    title: "Inglés para adolescentes",
    description:
      "Cursos orientados al desarrollo académico, la conversación en inglés y la preparación progresiva para certificaciones internacionales.",
    color: "from-blue-500 to-cyan-500",

    details: {
      subtitle: "Preparación académica y certificaciones",
      content: `
Los cursos para adolescentes fortalecen la comunicación oral, la comprensión auditiva, lectura y escritura.

Se trabaja con programas alineados a Cambridge y se prepara progresivamente a los alumnos para rendir certificaciones internacionales.

Incluye:
- Conversación.
- Gramática aplicada.
- Comprensión lectora.
- Producción escrita.
- Preparación para exámenes.
      `,
    },
  },

  {
    level: "Adults",
    duration: "Flexible",
    title: "Inglés para adultos",
    description:
      "Aprendé inglés para viajar, trabajar, estudiar o desenvolverte con confianza en situaciones cotidianas y profesionales.",
    color: "from-indigo-500 to-blue-700",

    details: {
      subtitle: "Inglés para objetivos reales",
      content: `
Programas orientados a adultos que desean mejorar su nivel para viajar, trabajar o desarrollarse profesionalmente.

Las clases priorizan la comunicación práctica y situaciones reales.
      `,
    },
  },

  {
    level: "Speaking",
    duration: "Conversación",
    title: "Cursos de conversación",
    description:
      "Mejorá tu fluidez, pronunciación y comprensión auditiva mediante clases de conversación y actividades de speaking.",
    color: "from-emerald-500 to-teal-600",

    details: {
      subtitle: "Fluidez y confianza",
      content: `
Cursos enfocados en la producción oral, pronunciación y comprensión auditiva.

Ideales para quienes desean soltarse al hablar inglés en contextos reales.
      `,
    },
  },

  {
    level: "Professional",
    duration: "Especializado",
    title: "Inglés profesional",
    description:
      "Cursos de inglés orientados a ingeniería, medicina, azafatas y otras áreas laborales y profesionales específicas.",
    color: "from-violet-500 to-purple-600",

    details: {
      subtitle: "Especialización profesional",
      content: `
Programas adaptados a diferentes áreas laborales y profesionales.

Incluye vocabulario técnico, situaciones laborales reales y preparación para entornos internacionales.
      `,
    },
  },

  {
    level: "Cambridge",
    duration: "Certificación",
    title: "Preparación de exámenes Cambridge",
    description:
      "Preparación integral para exámenes y certificaciones Cambridge, con acompañamiento durante todo el proceso de aprendizaje.",
    color: "from-amber-500 to-orange-500",

    details: {
      subtitle: "Certificaciones internacionales",
      content: `
Preparación para rendir exámenes Cambridge.

Los alumnos desarrollan las cuatro habilidades fundamentales:
- Reading
- Writing
- Listening
- Speaking

Contamos con experiencia en preparación y acompañamiento durante todo el proceso de certificación.
      `,
    },
  },
];

type Level = (typeof levels)[number];

export default function LevelsSection() {
  const [selectedLevel, setSelectedLevel] = useState<Level | null>(null);

  return (
    <>
      <section
        id="levels"
        aria-labelledby="levels-title"
        className="relative overflow-hidden bg-[#f7f9fc] py-12 sm:py-16 lg:py-20 2xl:py-28 scroll-mt-24"
      >
        {/* BACKGROUND */}
        <div
          aria-hidden="true"
          className="absolute top-0 right-0 w-[250px] h-[250px] lg:w-[500px] lg:h-[500px] bg-blue-100 rounded-full blur-3xl opacity-30 pointer-events-none"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* HEADER */}
          <div className="text-center mb-8 lg:mb-12 2xl:mb-20">
            <span className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-xs sm:text-sm font-semibold mb-4 2xl:mb-6">
              PROGRAMAS ACADÉMICOS
            </span>

            <h2
              id="levels-title"
              className="text-3xl sm:text-4xl xl:text-5xl 2xl:text-6xl font-semibold text-gray-900 tracking-tight leading-tight"
            >
              Cursos de inglés para{" "}
              <span className="text-blue-800">todas las edades</span>
            </h2>

            <p className="mt-4 lg:mt-5 2xl:mt-6 text-base lg:text-lg 2xl:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              En I.N.K Instituto de Inglés en San Miguel ofrecemos cursos para
              niños, adolescentes y adultos, programas de conversación, inglés
              profesional y preparación para exámenes Cambridge.
            </p>
          </div>

          {/* PROGRAMAS */}
          <ul className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-5 2xl:gap-8 items-stretch">
            {levels.map((item) => (
              <li
                key={item.level}
                className="group relative min-w-0 flex flex-col overflow-hidden bg-white rounded-2xl 2xl:rounded-3xl p-5 xl:p-6 2xl:p-8 border border-gray-200 shadow-sm hover:shadow-xl motion-safe:hover:-translate-y-1 transition-all duration-300"
              >
                {/* GLOW */}
                <div
                  aria-hidden="true"
                  className={`absolute top-0 right-0 w-32 h-32 2xl:w-40 2xl:h-40 rounded-full blur-3xl opacity-10 bg-gradient-to-br ${item.color} pointer-events-none`}
                />

                {/* BADGES */}
                <div className="relative flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`bg-gradient-to-r ${item.color} text-white font-semibold px-3.5 py-2 2xl:px-5 2xl:py-3 rounded-xl 2xl:rounded-2xl text-xs 2xl:text-sm shadow-md`}
                  >
                    {item.level}
                  </span>

                  <span className="text-gray-600 text-xs 2xl:text-sm font-medium">
                    {item.duration}
                  </span>
                </div>

                {/* CONTENIDO */}
                <div className="mt-5 2xl:mt-10 relative flex-1">
                  <h3 className="text-xl xl:text-2xl 2xl:text-3xl font-semibold text-gray-900 tracking-tight leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-3 2xl:mt-5 text-gray-600 text-sm lg:text-base 2xl:text-[17px] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* BOTÓN */}
                <div className="relative mt-6 2xl:mt-10">
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    aria-label={`Ver programa de ${item.title.toLowerCase()}`}
                    onClick={() => setSelectedLevel(item)}
                    className={`w-full min-h-11 2xl:min-h-14 px-4 py-3 rounded-xl 2xl:rounded-2xl text-white text-sm 2xl:text-base font-semibold bg-gradient-to-r ${item.color} flex items-center justify-center gap-2 motion-safe:hover:scale-[1.02] transition-all duration-300 shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600`}
                  >
                    Ver programa
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="mt-8 lg:mt-12 text-center">
            <p className="text-sm sm:text-base text-gray-600">
              ¿No sabés qué curso de inglés elegir?
            </p>

            <Link
              href="/inscriptions"
              className="mt-3 inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-blue-700 hover:text-blue-900 hover:underline underline-offset-4"
            >
              Consultanos por nuestros programas académicos
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {selectedLevel && (
        <LevelModal
          level={selectedLevel}
          onClose={() => setSelectedLevel(null)}
        />
      )}
    </>
  );
}
