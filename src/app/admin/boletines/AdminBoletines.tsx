"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import {
  Search,
  FileText,
  User,
  GraduationCap,
  CalendarDays,
  Eye,
  X,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Loader2,
  PenLine,
  Trash2,
} from "lucide-react";

import FirmaAdmin from "./FirmaAdmin";

/* ========================================= */
/* TYPES */
/* ========================================= */

export type AdminProfileData = {
  id: string;
  nombre: string | null;
  apellido: string | null;
  email: string | null;
  firma_url: string | null;
};

export type ConfirmacionBoletin = {
  id: string;
  nombre: string;
  apellido: string;
  dni: number;
  fecha_confirmacion: string;
};

export type AdminBoletin = {
  id: string;
  teacher_id: string;
  dni: number | string | null;
  estudiante_nombre: string | null;
  estudiante_apellido: string | null;
  profesor_nombre: string | null;
  profesor_apellido: string | null;
  anio: number | null;
  classroom: string | null;
  nivel: string | null;
  es_mayor_edad: boolean | null;
  nota_1: number | null;
  nota_2: number | null;
  nota_3: number | null;
  promedio: number | null;
  behaviour_1: string | null;
  behaviour_2: string | null;
  behaviour_3: string | null;
  ausentes: number | null;
  ausentes_2: number | null;
  ausentes_3: number | null;
  ausentes_promedio: number | null;
  observaciones_1: string | null;
  observaciones_2: string | null;
  observaciones_3: string | null;
  behaviour_final: string | null;
  observaciones_final: string | null;
  habilitado: boolean;
  created_at: string | null;
  updated_at: string | null;
  teacher_nombre: string | null;
  teacher_apellido: string | null;
  teacher_email: string | null;
  teacher_firma_url: string | null;
  confirmaciones?: ConfirmacionBoletin[];
};

type Props = {
  boletines: AdminBoletin[];
  admin: AdminProfileData;
};

type BoletinActionsProps = {
  boletin: AdminBoletin;
  habilitandoId: string | null;
  eliminandoId: string | null;
  onHabilitar: (id: string) => void;
  onDeshabilitar: (id: string) => void;
  onEliminar: (id: string, nombre: string) => void;
  compact?: boolean;
};

/* ========================================= */
/* HELPERS */
/* ========================================= */

function getAlumnoNombre(boletin: AdminBoletin) {
  return (
    [boletin.estudiante_nombre, boletin.estudiante_apellido]
      .filter(Boolean)
      .join(" ") || "Sin nombre"
  );
}

function getProfesorNombre(boletin: AdminBoletin) {
  return (
    [
      boletin.teacher_nombre ?? boletin.profesor_nombre,
      boletin.teacher_apellido ?? boletin.profesor_apellido,
    ]
      .filter(Boolean)
      .join(" ") || "No asignado"
  );
}

function formatFecha(fecha: string) {
  const date = new Date(fecha);

  if (Number.isNaN(date.getTime())) {
    return "Fecha no disponible";
  }

  return date.toLocaleDateString("es-AR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

/* ========================================= */
/* COMPONENTE PRINCIPAL */
/* ========================================= */

export default function AdminBoletines({ boletines, admin }: Props) {
  const router = useRouter();

  const [habilitandoId, setHabilitandoId] = useState<string | null>(null);

  const [eliminandoId, setEliminandoId] = useState<string | null>(null);

  const [boletinSuccess, setBoletinSuccess] = useState("");
  const [boletinError, setBoletinError] = useState("");
  const [search, setSearch] = useState("");

  /* ========================================= */
  /* BUSCADOR */
  /* ========================================= */

  const filteredBoletines = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch) return boletines;

    return boletines.filter((boletin) => {
      const classroom = String(boletin.classroom ?? "").toLowerCase();

      const estudiante = [
        boletin.estudiante_nombre,
        boletin.estudiante_apellido,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const profesor = [
        boletin.teacher_nombre ?? boletin.profesor_nombre,
        boletin.teacher_apellido ?? boletin.profesor_apellido,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const dni = String(boletin.dni ?? "").toLowerCase();
      const nivel = String(boletin.nivel ?? "").toLowerCase();
      const anio = String(boletin.anio ?? "").toLowerCase();

      return (
        estudiante.includes(normalizedSearch) ||
        profesor.includes(normalizedSearch) ||
        dni.includes(normalizedSearch) ||
        nivel.includes(normalizedSearch) ||
        anio.includes(normalizedSearch) ||
        classroom.includes(normalizedSearch)
      );
    });
  }, [boletines, search]);

  /* ========================================= */
  /* HABILITAR BOLETÍN */
  /* ========================================= */

  const handleHabilitarBoletin = async (boletinId: string) => {
    if (habilitandoId || eliminandoId) return;

    setBoletinError("");
    setBoletinSuccess("");
    setHabilitandoId(boletinId);

    try {
      const response = await fetch(
        `/api/admin/boletines/${boletinId}/habilitar`,
        {
          method: "PATCH",
        },
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "No se pudo habilitar el boletín.");
      }

      setBoletinSuccess("Boletín habilitado correctamente.");

      router.refresh();
    } catch (error) {
      console.error("Error habilitando boletín:", error);

      setBoletinError(
        error instanceof Error
          ? error.message
          : "No se pudo habilitar el boletín.",
      );
    } finally {
      setHabilitandoId(null);
    }
  };

  /* ========================================= */
  /* DESHABILITAR BOLETÍN */
  /* ========================================= */

  const handleDeshabilitarBoletin = async (boletinId: string) => {
    if (habilitandoId || eliminandoId) return;

    setBoletinError("");
    setBoletinSuccess("");
    setHabilitandoId(boletinId);

    try {
      const response = await fetch(
        `/api/admin/boletines/${boletinId}/deshabilitar`,
        {
          method: "PATCH",
        },
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "No se pudo deshabilitar el boletín.");
      }

      setBoletinSuccess("Boletín deshabilitado correctamente.");

      router.refresh();
    } catch (error) {
      console.error("Error deshabilitando boletín:", error);

      setBoletinError(
        error instanceof Error
          ? error.message
          : "No se pudo deshabilitar el boletín.",
      );
    } finally {
      setHabilitandoId(null);
    }
  };

  /* ========================================= */
  /* ELIMINAR BOLETÍN */
  /* ========================================= */

  const handleEliminarBoletin = async (
    boletinId: string,
    alumnoNombre: string,
  ) => {
    if (habilitandoId || eliminandoId) return;

    const confirmar = window.confirm(
      `¿Estás seguro de que querés eliminar el boletín de ${alumnoNombre}?\n\nEsta acción es permanente y no se puede deshacer.`,
    );

    if (!confirmar) return;

    setBoletinError("");
    setBoletinSuccess("");
    setEliminandoId(boletinId);

    try {
      const response = await fetch(`/api/admin/boletines/${boletinId}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "No se pudo eliminar el boletín.");
      }

      setBoletinSuccess("Boletín eliminado correctamente.");

      router.refresh();
    } catch (error) {
      console.error("Error eliminando boletín:", error);

      setBoletinError(
        error instanceof Error
          ? error.message
          : "No se pudo eliminar el boletín.",
      );
    } finally {
      setEliminandoId(null);
    }
  };

  /* ========================================= */
  /* RENDER */
  /* ========================================= */

  return (
    <div
      className="
        w-full min-w-0
        max-w-[1600px] mx-auto

        space-y-3
        lg:space-y-4
        2xl:space-y-6

        pb-5
        2xl:pb-10
      "
    >
      {/* ========================================= */}
      {/* ENCABEZADO */}
      {/* ========================================= */}

      <div className="flex items-start gap-3 2xl:gap-4">
        <div
          className="
            hidden sm:flex

            w-10 h-10
            2xl:w-12 2xl:h-12

            rounded-xl

            bg-indigo-50
            border border-indigo-100

            text-indigo-600

            items-center justify-center
            shrink-0
          "
        >
          <FileText className="w-5 h-5 2xl:w-6 2xl:h-6" />
        </div>

        <div className="min-w-0">
          <h1
            className="
              text-xl
              lg:text-2xl
              2xl:text-3xl

              font-bold
              tracking-tight
              text-slate-900
            "
          >
            Boletines
          </h1>

          <p
            className="
              mt-0.5

              text-xs
              lg:text-sm
              2xl:text-base

              text-slate-500
              leading-relaxed
            "
          >
            Consulta todos los boletines creados por los profesores y administra
            tu firma.
          </p>
        </div>
      </div>

      {/* ========================================= */}
      {/* FIRMA DEL ADMINISTRADOR */}
      {/* ========================================= */}

      <div className="w-full min-w-0">
        <FirmaAdmin admin={admin} />
      </div>

      {/* ========================================= */}
      {/* NOTIFICACIÓN DE ERROR */}
      {/* ========================================= */}

      {boletinError && (
        <div
          role="alert"
          className="
            flex items-start justify-between
            gap-2.5

            p-3
            2xl:p-4

            rounded-xl

            bg-red-50
            border border-red-200

            text-red-700
            text-xs
            lg:text-sm
          "
        >
          <div className="flex items-start gap-2 min-w-0">
            <AlertCircle size={17} className="shrink-0 mt-0.5" />

            <span className="[overflow-wrap:anywhere]">{boletinError}</span>
          </div>

          <button
            type="button"
            onClick={() => setBoletinError("")}
            aria-label="Cerrar error"
            className="
              shrink-0
              rounded-md p-1
              hover:bg-red-100
              hover:text-red-900
              transition-colors
            "
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* ========================================= */}
      {/* NOTIFICACIÓN DE ÉXITO */}
      {/* ========================================= */}

      {boletinSuccess && (
        <div
          role="status"
          className="
            fixed
            top-3 right-3 left-3
            sm:left-auto
            sm:top-4 sm:right-4
            2xl:top-6 2xl:right-6

            z-[9999]

            sm:max-w-sm
            2xl:max-w-md

            flex items-center
            gap-2.5

            rounded-xl
            2xl:rounded-2xl

            border border-green-200
            bg-white

            p-3
            2xl:p-4

            shadow-xl

            animate-in
            slide-in-from-right
            fade-in
            duration-300
          "
        >
          <div
            className="
              w-9 h-9
              2xl:w-11 2xl:h-11

              rounded-full
              bg-green-100
              text-green-600

              flex items-center justify-center
              shrink-0
            "
          >
            <CheckCircle2 size={19} />
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-900">
              ¡Operación exitosa!
            </p>

            <p className="text-xs 2xl:text-sm text-slate-500 mt-0.5">
              {boletinSuccess}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setBoletinSuccess("")}
            aria-label="Cerrar notificación"
            className="
              shrink-0
              rounded-md p-1.5

              text-slate-400
              hover:text-slate-700
              hover:bg-slate-100

              transition-colors
            "
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* ========================================= */}
      {/* GESTIÓN DE BOLETINES */}
      {/* ========================================= */}

      <section
        className="
          w-full min-w-0

          bg-white
          border border-slate-200

          rounded-xl
          lg:rounded-2xl
          2xl:rounded-3xl

          shadow-sm
          overflow-hidden
        "
      >
        {/* ========================================= */}
        {/* HEADER Y BUSCADOR */}
        {/* ========================================= */}

        <header
          className="
            flex flex-wrap
            items-center
            justify-between

            gap-3
            2xl:gap-4

            p-3
            lg:px-4 lg:py-3
            2xl:px-6 2xl:py-5

            border-b border-slate-200
            bg-slate-50
          "
        >
          <div
            className="
              flex items-center
              gap-2.5

              flex-1
              basis-[190px]
              min-w-0
            "
          >
            <div
              className="
                w-9 h-9
                2xl:w-11 2xl:h-11

                rounded-lg
                2xl:rounded-xl

                bg-indigo-100
                text-indigo-600

                flex items-center justify-center
                shrink-0
              "
            >
              <FileText className="w-[18px] h-[18px] 2xl:w-5 2xl:h-5" />
            </div>

            <div className="min-w-0">
              <h2
                className="
                  text-sm
                  2xl:text-base

                  font-bold
                  text-slate-900
                "
              >
                Gestión de Boletines
              </h2>

              <p className="text-xs 2xl:text-sm text-slate-500">
                {filteredBoletines.length}{" "}
                {filteredBoletines.length === 1
                  ? "boletín encontrado"
                  : "boletines encontrados"}
              </p>
            </div>
          </div>

          {/* BUSCADOR */}
          <div
            className="
              relative

              w-full
              sm:w-64
              lg:w-72
              2xl:w-80

              min-w-0
            "
          >
            <Search
              size={16}
              className="
                absolute
                left-3
                top-1/2
                -translate-y-1/2

                text-slate-400
                pointer-events-none
              "
            />

            <input
              type="text"
              placeholder="Buscar alumno, profesor, nivel..."
              aria-label="Buscar boletines"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="
                w-full

                h-9
                2xl:h-11

                pl-9 pr-9

                rounded-lg
                2xl:rounded-xl

                border border-slate-200
                bg-white

                text-xs
                lg:text-sm
                text-slate-800

                placeholder:text-slate-400

                outline-none
                focus:border-indigo-500
                focus:ring-2
                focus:ring-indigo-100

                transition-colors
              "
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Limpiar búsqueda"
                className="
                  absolute
                  right-2
                  top-1/2
                  -translate-y-1/2

                  w-6 h-6

                  rounded-md

                  flex items-center justify-center

                  text-slate-400
                  hover:bg-slate-100
                  hover:text-slate-700

                  transition-colors
                "
              >
                <X size={14} />
              </button>
            )}
          </div>
        </header>

        {/* ========================================= */}
        {/* LISTADO */}
        {/* ========================================= */}

        {filteredBoletines.length === 0 ? (
          <EmptyBoletines search={search} onClear={() => setSearch("")} />
        ) : (
          <>
            {/* ========================================= */}
            {/* DESKTOP - TABLA */}
            {/* ========================================= */}

            <div className="hidden xl:block w-full min-w-0 overflow-x-auto">
              <table
                className="
                  w-full
                  min-w-[850px]

                  table-fixed
                  border-collapse
                  text-left
                "
              >
                <colgroup>
                  <col className="w-[26%]" />
                  <col className="w-[12%]" />
                  <col className="w-[19%]" />
                  <col className="w-[12%]" />
                  <col className="w-[19%]" />
                  <col className="w-[12%]" />
                </colgroup>

                {/* HEADER TABLA */}
                <thead>
                  <tr className="bg-slate-50/70 border-b border-slate-200">
                    {[
                      "Estudiante",
                      "Curso",
                      "Profesor",
                      "Estado",
                      "Firmas",
                      "Acciones",
                    ].map((title, index) => (
                      <th
                        key={title}
                        scope="col"
                        className={`
                          px-2.5
                          2xl:px-4

                          py-2.5
                          2xl:py-3

                          text-[10px]
                          2xl:text-xs

                          font-semibold
                          uppercase
                          tracking-wide
                          text-slate-500

                          ${index === 5 ? "text-right" : "text-left"}
                        `}
                      >
                        {title}
                      </th>
                    ))}
                  </tr>
                </thead>

                {/* BODY TABLA */}
                <tbody className="divide-y divide-slate-100">
                  {filteredBoletines.map((boletin) => {
                    const alumnoNombre = getAlumnoNombre(boletin);

                    const profesorNombre = getProfesorNombre(boletin);

                    return (
                      <tr
                        key={boletin.id}
                        className="
                          hover:bg-slate-50/70
                          transition-colors
                        "
                      >
                        {/* ESTUDIANTE */}
                        <td className="px-2.5 2xl:px-4 py-3 2xl:py-4 align-top">
                          <div className="flex items-start gap-2 min-w-0">
                            <div
                              className="
                                w-8 h-8
                                2xl:w-10 2xl:h-10

                                rounded-lg
                                bg-indigo-50
                                text-indigo-500

                                flex items-center justify-center
                                shrink-0
                              "
                            >
                              <User size={16} />
                            </div>

                            <div className="flex-1 min-w-0">
                              <p
                                title={alumnoNombre}
                                className="
                                  text-xs
                                  2xl:text-sm

                                  font-semibold
                                  text-slate-900

                                  leading-snug
                                  [overflow-wrap:anywhere]
                                "
                              >
                                {alumnoNombre}
                              </p>

                              <p className="mt-0.5 text-[11px] 2xl:text-xs text-slate-500">
                                DNI: {boletin.dni || "N/A"}
                              </p>

                              <p
                                className="
                                  mt-0.5

                                  text-[11px]
                                  2xl:text-xs

                                  text-indigo-600
                                  font-medium

                                  [overflow-wrap:anywhere]
                                "
                              >
                                Aula: {boletin.classroom || "Sin aula"}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* CURSO */}
                        <td className="px-2.5 2xl:px-4 py-3 2xl:py-4 align-top">
                          <div className="space-y-1">
                            <div className="flex items-start gap-1.5 min-w-0">
                              <GraduationCap
                                size={14}
                                className="text-indigo-400 shrink-0"
                              />

                              <span className="text-xs 2xl:text-sm font-medium text-slate-700 [overflow-wrap:anywhere]">
                                {boletin.nivel || "N/A"}
                              </span>
                            </div>

                            <div className="flex items-center gap-1.5">
                              <CalendarDays
                                size={13}
                                className="text-slate-400 shrink-0"
                              />

                              <span className="text-[11px] 2xl:text-xs text-slate-500">
                                Año: {boletin.anio || "N/A"}
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* PROFESOR */}
                        <td className="px-2.5 2xl:px-4 py-3 2xl:py-4 align-top">
                          <p
                            title={profesorNombre}
                            className="
                              text-xs
                              2xl:text-sm

                              font-medium
                              text-slate-700
                              leading-snug

                              [overflow-wrap:anywhere]
                            "
                          >
                            {profesorNombre}
                          </p>
                        </td>

                        {/* ESTADO */}
                        <td className="px-2.5 2xl:px-4 py-3 2xl:py-4 align-top">
                          <BoletinEstado habilitado={boletin.habilitado} />
                        </td>

                        {/* FIRMAS */}
                        <td className="px-2.5 2xl:px-4 py-3 2xl:py-4 align-top">
                          <BoletinFirmas
                            confirmaciones={boletin.confirmaciones ?? []}
                            compact
                          />
                        </td>

                        {/* ACCIONES */}
                        <td className="px-2 2xl:px-3 py-3 2xl:py-4 align-top">
                          <BoletinActions
                            boletin={boletin}
                            habilitandoId={habilitandoId}
                            eliminandoId={eliminandoId}
                            onHabilitar={handleHabilitarBoletin}
                            onDeshabilitar={handleDeshabilitarBoletin}
                            onEliminar={handleEliminarBoletin}
                            compact
                          />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* ========================================= */}
            {/* MOBILE / NOTEBOOK - CARDS */}
            {/* ========================================= */}

            <div
              className="
                xl:hidden

                grid
                grid-cols-1
                md:grid-cols-2

                gap-3
                lg:gap-4

                p-3
                lg:p-4

                bg-slate-50/60

                items-stretch
              "
            >
              {filteredBoletines.map((boletin) => (
                <BoletinCard
                  key={boletin.id}
                  boletin={boletin}
                  habilitandoId={habilitandoId}
                  eliminandoId={eliminandoId}
                  onHabilitar={handleHabilitarBoletin}
                  onDeshabilitar={handleDeshabilitarBoletin}
                  onEliminar={handleEliminarBoletin}
                />
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}

/* ========================================= */
/* ESTADO DEL BOLETÍN */
/* ========================================= */

function BoletinEstado({ habilitado }: { habilitado: boolean }) {
  return (
    <span
      className={`
        inline-flex items-center
        gap-1

        px-1.5 py-1
        2xl:px-2

        rounded-md
        border

        text-[10px]
        2xl:text-xs

        font-semibold
        whitespace-nowrap

        shrink-0

        ${
          habilitado
            ? "bg-green-50 border-green-200 text-green-700"
            : "bg-slate-100 border-slate-200 text-slate-600"
        }
      `}
    >
      <span
        className={`
          w-1.5 h-1.5
          rounded-full
          shrink-0

          ${habilitado ? "bg-green-500" : "bg-slate-400"}
        `}
      />

      {habilitado ? "Habilitado" : "Oculto"}
    </span>
  );
}

/* ========================================= */
/* FIRMAS DEL BOLETÍN */
/* ========================================= */

function BoletinFirmas({
  confirmaciones,
  compact = false,
}: {
  confirmaciones: ConfirmacionBoletin[];
  compact?: boolean;
}) {
  const cantidad = confirmaciones.length;

  return (
    <div className="w-full min-w-0 space-y-2">
      {/* CONTADOR DE FIRMAS */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        {!compact && (
          <div className="flex items-center gap-1.5">
            <PenLine
              size={14}
              className={cantidad > 0 ? "text-emerald-600" : "text-slate-400"}
            />

            <span className="text-xs font-semibold text-slate-600">Firmas</span>
          </div>
        )}

        {cantidad > 0 ? (
          <span
            className="
              inline-flex items-center
              gap-1

              px-1.5 py-1
              rounded-md

              bg-emerald-50
              border border-emerald-200

              text-emerald-700
              text-[10px]
              2xl:text-xs

              font-medium
            "
          >
            <CheckCircle2 size={12} className="shrink-0" />
            {cantidad} {cantidad === 1 ? "firma" : "firmas"}
          </span>
        ) : (
          <span
            className="
              inline-flex items-center
              gap-1

              px-1.5 py-1
              rounded-md

              bg-slate-50
              border border-slate-200

              text-slate-500
              text-[10px]
              2xl:text-xs

              font-medium
              whitespace-nowrap
            "
          >
            {compact && <PenLine size={12} />}
            Sin firmar
          </span>
        )}
      </div>

      {/* LISTADO DE CONFIRMACIONES */}
      {cantidad > 0 && (
        <div className="space-y-1.5">
          {confirmaciones.map((conf) => (
            <div
              key={conf.id}
              className={`
                min-w-0

                ${
                  compact
                    ? "border-l-2 border-emerald-200 pl-2 py-0.5"
                    : "rounded-lg border border-slate-200 bg-white p-2"
                }
              `}
            >
              <p
                className="
                  text-[11px]
                  2xl:text-xs

                  font-semibold
                  text-slate-700

                  leading-snug
                  [overflow-wrap:anywhere]
                "
              >
                {conf.nombre} {conf.apellido}
              </p>

              <div
                className={`
                  mt-0.5

                  text-[10px]
                  2xl:text-[11px]

                  text-slate-500

                  ${
                    compact
                      ? "space-y-0.5"
                      : "flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5"
                  }
                `}
              >
                <p>DNI: {conf.dni}</p>

                <p className="text-slate-400">
                  {formatFecha(conf.fecha_confirmacion)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ========================================= */
/* ACCIONES DEL BOLETÍN */
/* ========================================= */

function BoletinActions({
  boletin,
  habilitandoId,
  eliminandoId,
  onHabilitar,
  onDeshabilitar,
  onEliminar,
  compact = false,
}: BoletinActionsProps) {
  const isChanging = habilitandoId === boletin.id;
  const isDeleting = eliminandoId === boletin.id;

  const disabled = habilitandoId !== null || eliminandoId !== null;

  const baseClass = compact
    ? `
      w-7 h-7
      2xl:w-9 2xl:h-9

      rounded-md
      2xl:rounded-lg

      inline-flex items-center justify-center

      shrink-0
      transition-colors

      disabled:opacity-50
      disabled:cursor-not-allowed
    `
    : `
      min-h-9
      min-w-0

      px-1.5 py-2

      rounded-lg
      border

      inline-flex items-center justify-center
      gap-1

      text-[11px]
      font-semibold

      transition-colors

      disabled:opacity-50
      disabled:cursor-not-allowed
    `;

  const visibilityLabel = boletin.habilitado ? "Ocultar" : "Publicar";

  return (
    <div
      className={
        compact
          ? "flex flex-wrap items-center justify-end gap-0.5 2xl:gap-1"
          : "grid grid-cols-2 sm:grid-cols-3 gap-1.5"
      }
    >
      {/* VER BOLETÍN */}
      <Link
        href={`/admin/boletines/${boletin.id}`}
        title="Ver boletín"
        aria-label="Ver boletín"
        className={`
          ${baseClass}

          ${
            compact
              ? "text-indigo-600 hover:bg-indigo-50"
              : "bg-indigo-50 border-indigo-200 text-indigo-700 hover:bg-indigo-100"
          }
        `}
      >
        <Eye size={15} className="shrink-0" />

        {!compact && <span>Ver boletín</span>}
      </Link>

      {/* PUBLICAR / OCULTAR */}
      <button
        type="button"
        disabled={disabled}
        onClick={() =>
          boletin.habilitado
            ? onDeshabilitar(boletin.id)
            : onHabilitar(boletin.id)
        }
        title={
          boletin.habilitado ? "Deshabilitar (ocultar)" : "Habilitar (publicar)"
        }
        aria-label={visibilityLabel}
        className={`
          ${baseClass}

          ${
            boletin.habilitado
              ? compact
                ? "text-slate-400 hover:text-red-600 hover:bg-red-50"
                : "bg-red-50 border-red-200 text-red-700 hover:bg-red-100"
              : compact
                ? "text-slate-400 hover:text-green-600 hover:bg-green-50"
                : "bg-green-50 border-green-200 text-green-700 hover:bg-green-100"
          }
        `}
      >
        {isChanging ? (
          <Loader2 size={15} className="animate-spin shrink-0" />
        ) : boletin.habilitado ? (
          <XCircle size={15} className="shrink-0" />
        ) : (
          <CheckCircle2 size={15} className="shrink-0" />
        )}

        {!compact && (
          <span>{isChanging ? "Procesando..." : visibilityLabel}</span>
        )}
      </button>

      {/* ELIMINAR BOLETÍN */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => onEliminar(boletin.id, getAlumnoNombre(boletin))}
        title="Eliminar boletín"
        aria-label="Eliminar boletín"
        className={`
          ${baseClass}

          ${
            compact
              ? "text-slate-400 hover:text-red-700 hover:bg-red-100"
              : `
                col-span-2 sm:col-span-1

                bg-red-50
                border-red-200
                text-red-700

                hover:bg-red-100
              `
          }
        `}
      >
        {isDeleting ? (
          <Loader2 size={15} className="animate-spin shrink-0" />
        ) : (
          <Trash2 size={15} className="shrink-0" />
        )}

        {!compact && <span>{isDeleting ? "Eliminando..." : "Eliminar"}</span>}
      </button>
    </div>
  );
}

/* ========================================= */
/* CARD DEL BOLETÍN */
/* ========================================= */

function BoletinCard({
  boletin,
  habilitandoId,
  eliminandoId,
  onHabilitar,
  onDeshabilitar,
  onEliminar,
}: BoletinActionsProps) {
  const alumnoNombre = getAlumnoNombre(boletin);
  const profesorNombre = getProfesorNombre(boletin);

  return (
    <article
      className="
        w-full min-w-0 h-full

        flex flex-col

        bg-white
        border border-slate-200

        rounded-xl

        shadow-sm
        hover:shadow-md
        hover:border-indigo-200

        overflow-hidden
        transition-all
      "
    >
      {/* ========================================= */}
      {/* CABECERA */}
      {/* ========================================= */}

      <header className="p-3 border-b border-slate-100">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-2 min-w-0 flex-1">
            <div
              className="
                w-9 h-9

                rounded-lg

                bg-indigo-50
                border border-indigo-100
                text-indigo-500

                flex items-center justify-center
                shrink-0
              "
            >
              <User size={17} />
            </div>

            <div className="flex-1 min-w-0">
              <h3
                className="
                  text-sm
                  font-semibold
                  text-slate-900

                  leading-snug
                  [overflow-wrap:anywhere]
                "
              >
                {alumnoNombre}
              </h3>

              <p className="mt-0.5 text-[11px] text-slate-500">
                DNI: {boletin.dni || "N/A"}
              </p>

              <p className="mt-0.5 text-[11px] text-indigo-600 font-medium [overflow-wrap:anywhere]">
                Aula: {boletin.classroom || "Sin aula"}
              </p>
            </div>
          </div>

          <BoletinEstado habilitado={boletin.habilitado} />
        </div>
      </header>

      {/* ========================================= */}
      {/* INFORMACIÓN PRINCIPAL */}
      {/* ========================================= */}

      <div className="flex-1 min-w-0 p-3 space-y-2.5">
        <div className="grid grid-cols-2 gap-2">
          {/* CURSO */}
          <div
            className="
              min-w-0
              rounded-lg

              bg-slate-50
              border border-slate-100

              p-2.5
            "
          >
            <p className="text-[10px] uppercase tracking-wide font-semibold text-slate-400">
              Curso
            </p>

            <div className="mt-1 flex items-start gap-1.5">
              <GraduationCap size={14} className="text-indigo-500 shrink-0" />

              <span className="text-xs font-semibold text-slate-700 [overflow-wrap:anywhere]">
                {boletin.nivel || "N/A"}
              </span>
            </div>

            <div className="mt-1 flex items-center gap-1.5">
              <CalendarDays size={12} className="text-slate-400 shrink-0" />

              <span className="text-[11px] text-slate-500">
                Año: {boletin.anio || "N/A"}
              </span>
            </div>
          </div>

          {/* PROFESOR */}
          <div
            className="
              min-w-0
              rounded-lg

              bg-slate-50
              border border-slate-100

              p-2.5
            "
          >
            <p className="text-[10px] uppercase tracking-wide font-semibold text-slate-400">
              Profesor
            </p>

            <div className="mt-1 flex items-start gap-1.5">
              <User size={14} className="text-slate-400 shrink-0" />

              <span className="text-xs font-semibold text-slate-700 [overflow-wrap:anywhere]">
                {profesorNombre}
              </span>
            </div>
          </div>
        </div>

        {/* FIRMAS */}
        <div
          className="
            min-w-0
            rounded-lg

            bg-slate-50
            border border-slate-100

            p-2.5
          "
        >
          <BoletinFirmas confirmaciones={boletin.confirmaciones ?? []} />
        </div>
      </div>

      {/* ========================================= */}
      {/* ACCIONES */}
      {/* ========================================= */}

      <footer
        className="
          mt-auto
          shrink-0

          p-3

          border-t border-slate-100
          bg-slate-50/50
        "
      >
        <BoletinActions
          boletin={boletin}
          habilitandoId={habilitandoId}
          eliminandoId={eliminandoId}
          onHabilitar={onHabilitar}
          onDeshabilitar={onDeshabilitar}
          onEliminar={onEliminar}
        />
      </footer>
    </article>
  );
}

/* ========================================= */
/* ESTADO VACÍO */
/* ========================================= */

function EmptyBoletines({
  search,
  onClear,
}: {
  search: string;
  onClear: () => void;
}) {
  return (
    <div
      className="
        px-4 py-8
        lg:py-10
        2xl:py-14

        text-center
      "
    >
      <div
        className="
          w-12 h-12
          2xl:w-16 2xl:h-16

          mx-auto

          rounded-xl

          bg-slate-50
          border border-slate-100
          text-slate-400

          flex items-center justify-center
        "
      >
        {search.trim() ? (
          <Search className="w-6 h-6 2xl:w-8 2xl:h-8" />
        ) : (
          <FileText className="w-6 h-6 2xl:w-8 2xl:h-8" />
        )}
      </div>

      <h3
        className="
          mt-3

          text-sm
          lg:text-base
          2xl:text-lg

          font-semibold
          text-slate-900
        "
      >
        No se encontraron boletines
      </h3>

      <p
        className="
          mt-1

          max-w-sm mx-auto

          text-xs
          2xl:text-sm

          text-slate-500
          leading-relaxed
        "
      >
        {search.trim()
          ? "Probá buscando con otros términos."
          : "Todavía no hay boletines cargados en el sistema."}
      </p>

      {search.trim() && (
        <button
          type="button"
          onClick={onClear}
          className="
            mt-4

            inline-flex items-center justify-center
            gap-1.5

            min-h-9
            px-3 py-2

            rounded-lg

            bg-slate-100
            hover:bg-slate-200

            text-xs
            font-semibold
            text-slate-700

            transition-colors
          "
        >
          <X size={14} />
          Limpiar búsqueda
        </button>
      )}
    </div>
  );
}
