"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import {
  ArrowLeft,
  CalendarDays,
  Plus,
  ChevronDown,
  Globe,
  School,
} from "lucide-react";

type Props = {
  onGlobal: () => void;
  onClassroom: () => void;
};

export default function CalendarHeader({ onGlobal, onClassroom }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  /* ========================================= */
  /* CERRAR DROPDOWN */
  /* ========================================= */

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: PointerEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handleClickOutside);

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);

      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  /* ========================================= */
  /* ACCIONES */
  /* ========================================= */

  const handleGlobal = () => {
    setIsOpen(false);
    onGlobal();
  };

  const handleClassroom = () => {
    setIsOpen(false);
    onClassroom();
  };

  return (
    <section
      style={{
        backgroundColor: "#075985",
        backgroundImage:
          "linear-gradient(110deg, #0e7490 0%, #0369a1 50%, #1d4ed8 100%)",
        color: "#ffffff",
      }}
      className={`
        relative
        isolate
        w-full
        min-w-0

        rounded-2xl
        lg:rounded-[24px]
        2xl:rounded-[32px]

        p-4
        sm:p-5
        lg:p-6
        2xl:p-10

        shadow-lg

        ${isOpen ? "z-20" : "z-0"}
      `}
    >
      {/* ========================================= */}
      {/* DECORACIONES */}
      {/* ========================================= */}

      <div
        aria-hidden="true"
        className="
          absolute
          inset-0

          overflow-hidden

          rounded-2xl
          lg:rounded-[24px]
          2xl:rounded-[32px]

          pointer-events-none
        "
      >
        <div
          className="
            absolute

            -right-12
            -top-16

            w-44 h-44
            lg:w-56 lg:h-56
            2xl:w-72 2xl:h-72

            rounded-full
            bg-white/10
          "
        />

        <div
          className="
            absolute

            -left-10
            -bottom-16

            w-32 h-32
            2xl:w-48 2xl:h-48

            rounded-full
            bg-white/5
          "
        />
      </div>

      {/* ========================================= */}
      {/* CONTENIDO PRINCIPAL */}
      {/* ========================================= */}

      <div
        className="
          relative

          flex
          flex-col

          gap-4
          lg:gap-5
          2xl:gap-8

          xl:flex-row
          xl:items-center
          xl:justify-between

          min-w-0
        "
      >
        {/* ========================================= */}
        {/* INFORMACIÓN */}
        {/* ========================================= */}

        <div
          className="
            flex
            items-start
            sm:items-center

            flex-1
            min-w-0

            gap-3
            lg:gap-4
            2xl:gap-6
          "
        >
          {/* ICONO */}

          <div
            className="
              w-11 h-11
              sm:w-12 sm:h-12
              lg:w-14 lg:h-14
              2xl:w-20 2xl:h-20

              rounded-xl
              lg:rounded-2xl
              2xl:rounded-3xl

              bg-white/15
              border border-white/20

              flex
              items-center
              justify-center

              shadow-md
              shrink-0
            "
          >
            <CalendarDays
              className="
                w-6 h-6
                sm:w-7 sm:h-7
                lg:w-8 lg:h-8
                2xl:w-10 2xl:h-10
              "
            />
          </div>

          {/* TÍTULO Y DESCRIPCIÓN */}

          <div className="flex-1 min-w-0">
            <p
              style={{
                color: "#cffafe",
              }}
              className="
                text-[10px]
                sm:text-xs

                uppercase
                tracking-widest
                font-semibold

                mb-1
              "
            >
              Gestión académica
            </p>

            <h1
              style={{
                color: "#ffffff",
              }}
              className="
                text-xl
                sm:text-2xl
                lg:text-3xl
                2xl:text-4xl

                font-bold
                tracking-tight
                leading-tight
              "
            >
              Calendario Académico
            </h1>

            <p
              style={{
                color: "#e0f2fe",
              }}
              className="
                mt-1.5
                lg:mt-2

                text-xs
                sm:text-sm
                2xl:text-base

                leading-relaxed
                max-w-2xl
              "
            >
              Visualizá todas las fechas importantes del instituto, filtrá por
              aula y administrá el calendario académico.
            </p>
          </div>
        </div>

        {/* ========================================= */}
        {/* ACCIONES */}
        {/* ========================================= */}

        <div
          ref={dropdownRef}
          className="
            relative

            grid
            grid-cols-2

            sm:flex
            sm:flex-wrap
            sm:items-center

            gap-2
            sm:gap-3
            2xl:gap-4

            w-full
            xl:w-auto

            min-w-0
            shrink-0
          "
        >
          {/* ========================================= */}
          {/* VOLVER AL DASHBOARD */}
          {/* ========================================= */}

          <Link
            href="/admin/dashboard"
            style={{
              color: "#ffffff",
            }}
            className="
              flex
              items-center
              justify-center

              min-w-0

              h-10
              sm:h-11
              2xl:h-12

              px-2
              sm:px-4
              2xl:px-5

              gap-1.5
              sm:gap-2

              rounded-xl
              2xl:rounded-2xl

              bg-white/15
              hover:bg-white/25

              border border-white/20

              text-xs
              sm:text-sm
              2xl:text-base

              font-semibold

              transition-colors
              duration-200
            "
          >
            <ArrowLeft
              className="
                w-3.5 h-3.5
                sm:w-4 sm:h-4
                2xl:w-[18px] 2xl:h-[18px]

                shrink-0
              "
            />

            <span>Dashboard</span>
          </Link>

          {/* ========================================= */}
          {/* NUEVA FECHA */}
          {/* ========================================= */}

          <button
            ref={triggerRef}
            type="button"
            onClick={() => setIsOpen((previous) => !previous)}
            aria-expanded={isOpen}
            aria-controls="calendar-create-dropdown"
            style={{
              backgroundColor: "#ffffff",
              color: "#0e7490",
            }}
            className="
              flex
              items-center
              justify-center

              min-w-0

              h-10
              sm:h-11
              2xl:h-12

              px-2
              sm:px-4
              2xl:px-5

              gap-1.5
              sm:gap-2

              rounded-xl
              2xl:rounded-2xl

              text-xs
              sm:text-sm
              2xl:text-base

              font-semibold

              shadow-md

              hover:opacity-90
              active:scale-[0.98]

              transition-all
              duration-200

              cursor-pointer
            "
          >
            <Plus
              className="
                w-4 h-4
                2xl:w-[18px] 2xl:h-[18px]

                shrink-0
              "
            />

            <span>Nueva fecha</span>

            <ChevronDown
              className={`
                w-3.5 h-3.5
                sm:w-4 sm:h-4
                2xl:w-[18px] 2xl:h-[18px]

                shrink-0

                transition-transform
                duration-200

                ${isOpen ? "rotate-180" : ""}
              `}
            />
          </button>

          {/* ========================================= */}
          {/* DROPDOWN MENU */}
          {/* ========================================= */}

          {isOpen && (
            <div
              id="calendar-create-dropdown"
              style={{
                backgroundColor: "#ffffff",
                borderColor: "#e2e8f0",
                color: "#0f172a",
              }}
              className="
                absolute

                top-full
                left-0
                right-0

                sm:left-auto
                sm:right-0

                mt-2
                sm:mt-3

                w-full
                sm:w-80
                sm:max-w-[calc(100vw-32px)]

                rounded-xl
                sm:rounded-2xl

                border
                shadow-2xl

                overflow-hidden

                z-30
              "
            >
              {/* ENCABEZADO DEL DROPDOWN */}

              <div
                className="
                  px-3 py-2.5
                  sm:px-4 sm:py-3

                  bg-slate-50

                  border-b
                  border-slate-200
                "
              >
                <p
                  className="
                    text-xs
                    font-bold
                    text-slate-800
                  "
                >
                  Crear nueva fecha
                </p>

                <p
                  className="
                    mt-0.5
                    text-[11px]
                    sm:text-xs
                    text-slate-500
                  "
                >
                  Seleccioná el alcance del evento.
                </p>
              </div>

              {/* ========================================= */}
              {/* TODAS LAS AULAS */}
              {/* ========================================= */}

              <button
                type="button"
                onClick={handleGlobal}
                className="
                  w-full
                  min-w-0

                  flex
                  items-center

                  gap-3

                  px-3 py-3
                  sm:px-4 sm:py-4

                  text-left

                  hover:bg-cyan-50
                  active:bg-cyan-100

                  transition-colors
                  duration-200

                  cursor-pointer
                "
              >
                <div
                  style={{
                    backgroundColor: "#ecfeff",
                    borderColor: "#a5f3fc",
                    color: "#0e7490",
                  }}
                  className="
                    w-9 h-9
                    sm:w-10 sm:h-10

                    rounded-xl
                    border

                    flex
                    items-center
                    justify-center

                    shrink-0
                  "
                >
                  <Globe
                    className="
                      w-[18px] h-[18px]
                      sm:w-5 sm:h-5
                    "
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <p
                    className="
                      text-sm
                      font-semibold
                      text-slate-800
                    "
                  >
                    Todas las aulas
                  </p>

                  <p
                    className="
                      mt-0.5

                      text-xs
                      text-slate-500
                      leading-relaxed
                    "
                  >
                    La fecha se creará en todas las clases.
                  </p>
                </div>
              </button>

              {/* ========================================= */}
              {/* AULA ESPECÍFICA */}
              {/* ========================================= */}

              <button
                type="button"
                onClick={handleClassroom}
                className="
                  w-full
                  min-w-0

                  flex
                  items-center

                  gap-3

                  px-3 py-3
                  sm:px-4 sm:py-4

                  text-left

                  border-t
                  border-slate-100

                  hover:bg-blue-50
                  active:bg-blue-100

                  transition-colors
                  duration-200

                  cursor-pointer
                "
              >
                <div
                  style={{
                    backgroundColor: "#eff6ff",
                    borderColor: "#bfdbfe",
                    color: "#1d4ed8",
                  }}
                  className="
                    w-9 h-9
                    sm:w-10 sm:h-10

                    rounded-xl
                    border

                    flex
                    items-center
                    justify-center

                    shrink-0
                  "
                >
                  <School
                    className="
                      w-[18px] h-[18px]
                      sm:w-5 sm:h-5
                    "
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <p
                    className="
                      text-sm
                      font-semibold
                      text-slate-800
                    "
                  >
                    Aula específica
                  </p>

                  <p
                    className="
                      mt-0.5

                      text-xs
                      text-slate-500
                      leading-relaxed
                    "
                  >
                    Seleccioná una clase en particular.
                  </p>
                </div>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
