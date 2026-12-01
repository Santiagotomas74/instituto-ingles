"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  ArrowLeft,
  Plus,
  Upload,
  CalendarDays,
  Megaphone,
  Clock3,
  GraduationCap,
} from "lucide-react";

import { Classroom } from "../types";

type Props = {
  classroomId: string;
};

export default function ClassroomHeader({ classroomId }: Props) {
  const router = useRouter();

  const [classroom, setClassroom] = useState<Classroom | null>(null);

  useEffect(() => {
    let active = true;

    const loadClassroom = async () => {
      try {
        const res = await fetch(`/api/teacher/classroom/${classroomId}/aula`, {
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error("Error cargando aula");
        }

        const data = await res.json();

        if (active) {
          setClassroom(data.classroom);
        }
      } catch (error) {
        console.error("Error cargando aula:", error);
      }
    };

    if (classroomId) {
      loadClassroom();
    }

    return () => {
      active = false;
    };
  }, [classroomId]);

  if (!classroom) {
    return null;
  }

  const actions = [
    {
      label: "Nueva fecha importante",
      icon: CalendarDays,
      onClick: () =>
        router.push(
          `/teacher/classrooms/${classroomId}?tab=important-dates&new=true`,
        ),
      className:
        "bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-600/10",
    },
    {
      label: "Nuevo anuncio",
      icon: Megaphone,
      onClick: () =>
        router.push(
          `/teacher/classrooms/${classroomId}?tab=announcements&new=true`,
        ),
      className:
        "border border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700",
    },
  ];

  return (
    <section className="mt-4 mb-5 w-full min-w-0 sm:mt-5 xl:mt-6">
      {/* NAVEGACIÓN */}
      <div className="mb-4">
        <Link
          href="/teacher/dashboard"
          className="
            group inline-flex items-center gap-2
            rounded-lg py-1 pr-2
            text-xs font-medium text-slate-500
            transition-colors hover:text-blue-700
            sm:text-sm
          "
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white ring-1 ring-slate-200 transition group-hover:bg-blue-50 group-hover:ring-blue-200">
            <ArrowLeft size={15} />
          </span>
          Volver a mis aulas
        </Link>
      </div>

      {/* ENCABEZADO */}
      <div
        className="
          flex min-w-0 flex-col gap-4
          rounded-2xl border border-slate-200
          bg-white p-3 shadow-sm
          sm:gap-5 sm:p-4
          lg:flex-row lg:items-center lg:justify-between
          xl:p-5
        "
      >
        {/* INFORMACIÓN DEL AULA */}
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          {/* NIVEL */}
          <div
            className="
              flex h-12 w-12 shrink-0 flex-col
              items-center justify-center
              rounded-xl bg-blue-600
              text-white shadow-md shadow-blue-600/15
              sm:h-14 sm:w-14 sm:rounded-2xl
            "
          >
            <GraduationCap size={17} className="mb-0.5 opacity-90" />

            <span className="text-xs font-bold leading-none sm:text-sm">
              {classroom.nivel}
            </span>
          </div>

          {/* NOMBRE Y HORARIO */}
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-blue-600 sm:text-[11px]">
                Aula virtual
              </span>

              <span className="h-1 w-1 rounded-full bg-slate-300" />

              <span className="text-[10px] font-medium text-slate-400 sm:text-xs">
                Nivel {classroom.nivel}
              </span>
            </div>

            <h1
              className="
                break-words text-lg font-bold
                leading-tight tracking-tight text-slate-900
                sm:text-xl xl:text-2xl
              "
            >
              {classroom.nombre}
            </h1>

            <div className="mt-2 flex min-w-0 items-center gap-1.5 text-xs text-slate-500 sm:text-sm">
              <Clock3 size={14} className="shrink-0 text-slate-400" />

              <span className="truncate">{classroom.horario}</span>
            </div>
          </div>
        </div>

        {/* ACCIONES */}
        <div
          className="
            grid w-full grid-cols-1 gap-2
            sm:grid-cols-2
            lg:w-auto lg:min-w-0
            xl:gap-2.5
          "
        >
          {actions.map((action) => {
            const Icon = action.icon;

            return (
              <button
                key={action.label}
                type="button"
                onClick={action.onClick}
                className={`
                  inline-flex min-h-10 min-w-0
                  items-center justify-center gap-2
                  rounded-xl px-3 py-2
                  text-xs font-semibold
                  transition-all duration-200
                  active:scale-[0.98]
                  sm:whitespace-nowrap sm:px-3.5
                  xl:min-h-11 xl:px-4 xl:text-sm
                  ${action.className}
                `}
              >
                <Icon size={16} className="shrink-0" />

                <span>{action.label}</span>

                <Plus
                  size={13}
                  className="ml-auto shrink-0 opacity-70 sm:ml-0"
                />
              </button>
            );
          })}

          {/* SUBIR MATERIAL */}
          <Link
            href={`/teacher/classrooms/${classroomId}/materials/new`}
            className="
              inline-flex min-h-10 min-w-0
              items-center justify-center gap-2
              rounded-xl bg-cyan-600 px-3 py-2
              text-xs font-semibold text-white
              shadow-sm shadow-cyan-600/10
              transition-all duration-200
              hover:bg-cyan-700
              active:scale-[0.98]
              sm:col-span-2 sm:justify-self-center
              sm:min-w-[180px]
              lg:col-span-1 lg:justify-self-stretch
              xl:min-h-11 xl:px-4 xl:text-sm
            "
          >
            <Upload size={16} className="shrink-0" />

            <span>Subir material</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
