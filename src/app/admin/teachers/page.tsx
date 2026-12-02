"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import Navbar from "../dashboard/components/AdminNavbar";
import AdminSidebar from "../dashboard/components/AdminSidebar";

import {
  Search,
  Plus,
  Pencil,
  GraduationCap,
  User,
  Calendar,
  ArrowLeft,
  IdCard,
  Trash2,
  Users,
  Loader2,
  AlertCircle,
  X,
} from "lucide-react";

type Teacher = {
  id: string;
  dni: number;
  nombre: string;
  apellido: string;
  email: string;
  fecha_nacimiento: string;
};

export default function AdminTeachersPage() {
  const [search, setSearch] = useState("");
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const [deletingTeacherId, setDeletingTeacherId] = useState<string | null>(
    null,
  );

  // OBTENER PROFESORES
  const fetchTeachers = async () => {
    try {
      setLoading(true);
      setError(false);

      const res = await fetch("/api/admin/teachers", {
        cache: "no-store",
      });

      const data = await res.json();

      if (!res.ok || data.success === false) {
        throw new Error(
          data.message || "No se pudieron obtener los profesores.",
        );
      }

      setTeachers(data.teachers || []);
    } catch (error) {
      console.error(error);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  // FILTRAR PROFESORES
  const filteredTeachers = teachers.filter((teacher) =>
    `${teacher.nombre} ${teacher.apellido}`
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  );

  // ELIMINAR PROFESOR
  const handleDeleteTeacher = async (teacherId: string) => {
    if (deletingTeacherId) return;

    const confirmed = window.confirm(
      "¿Estás seguro de que querés eliminar este profesor?",
    );

    if (!confirmed) return;

    try {
      setDeletingTeacherId(teacherId);

      const res = await fetch(`/api/admin/teachers/${teacherId}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        alert(data.message || "No se pudo eliminar el profesor.");

        return;
      }

      setTeachers((currentTeachers) =>
        currentTeachers.filter((teacher) => teacher.id !== teacherId),
      );
    } catch (error) {
      console.error("Error eliminando profesor:", error);

      alert("Error eliminando profesor.");
    } finally {
      setDeletingTeacherId(null);
    }
  };

  return (
    <main className="min-h-screen w-full min-w-0 bg-slate-100 flex">
      {/* ========================================= */}
      {/* SIDEBAR */}
      {/* ========================================= */}

      <aside className="sticky top-0 h-dvh shrink-0 self-start">
        <AdminSidebar />
      </aside>

      {/* ========================================= */}
      {/* CONTENIDO PRINCIPAL */}
      {/* ========================================= */}

      <div className="flex-1 min-w-0">
        {/* NAVBAR */}
        <header className="sticky top-0 z-30">
          <Navbar />
        </header>

        {/* ========================================= */}
        {/* HERO */}
        {/* ========================================= */}

        <section
          className="
            relative overflow-hidden

            bg-gradient-to-r
            from-slate-950
            via-blue-950
            to-cyan-900

            px-4 py-5
            sm:px-5 sm:py-6
            lg:px-6
            2xl:px-10 2xl:py-10

            text-white
          "
        >
          {/* DECORACIÓN */}
          <div
            aria-hidden="true"
            className="
              absolute
              -top-24 -left-16
              w-64 h-64
              2xl:w-96 2xl:h-96
              bg-cyan-500/20
              blur-[90px]
              rounded-full
              pointer-events-none
            "
          />

          <div
            aria-hidden="true"
            className="
              absolute
              -right-16 -bottom-32
              w-64 h-64
              2xl:w-96 2xl:h-96
              bg-blue-500/20
              blur-[90px]
              rounded-full
              pointer-events-none
            "
          />

          <div
            className="
              relative z-10
              max-w-[1600px] mx-auto

              flex flex-wrap
              items-center
              justify-between

              gap-4
              2xl:gap-6
            "
          >
            {/* INFORMACIÓN */}
            <div
              className="
                flex items-start
                gap-3 2xl:gap-4

                flex-1
                basis-[240px]
                min-w-0
              "
            >
              {/* ICONO */}
              <div
                className="
                  hidden sm:flex

                  w-11 h-11
                  lg:w-12 lg:h-12
                  2xl:w-16 2xl:h-16

                  rounded-xl
                  2xl:rounded-2xl

                  bg-white/10
                  border border-white/10

                  items-center justify-center
                  text-cyan-300
                  shrink-0
                "
              >
                <GraduationCap className="w-6 h-6 2xl:w-8 2xl:h-8" />
              </div>

              <div className="flex-1 min-w-0">
                <p
                  className="
                    text-[10px]
                    2xl:text-xs

                    text-cyan-300
                    uppercase
                    tracking-[0.15em]
                    font-semibold
                  "
                >
                  Admin Panel
                </p>

                <h1
                  className="
                    mt-1

                    text-2xl
                    lg:text-3xl
                    2xl:text-4xl

                    font-bold
                    leading-tight
                    tracking-tight
                  "
                >
                  Teachers
                </h1>

                <p
                  className="
                    mt-1.5
                    2xl:mt-2

                    max-w-xl

                    text-xs
                    lg:text-sm
                    2xl:text-base

                    text-slate-300
                    leading-relaxed
                  "
                >
                  Administrá los profesores del instituto, asignaciones,
                  información de contacto y niveles académicos.
                </p>
              </div>
            </div>

            {/* VOLVER AL PANEL */}
            <Link
              href="/admin/dashboard"
              className="
                inline-flex items-center justify-center
                gap-2

                w-full sm:w-auto
                min-h-9
                2xl:min-h-11

                px-3.5 py-2
                2xl:px-5

                rounded-lg
                2xl:rounded-xl

                bg-white/10
                border border-white/10
                hover:bg-white/20

                text-white
                text-xs
                2xl:text-sm
                font-semibold

                shrink-0
                transition-colors
              "
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              Volver al panel
            </Link>
          </div>
        </section>

        {/* ========================================= */}
        {/* CONTENIDO */}
        {/* ========================================= */}

        <section
          className="
            w-full min-w-0

            p-3
            sm:p-4
            lg:p-5
            2xl:p-8
          "
        >
          <div
            className="
              max-w-[1600px]
              mx-auto

              space-y-3
              lg:space-y-4
              2xl:space-y-5
            "
          >
            {/* ========================================= */}
            {/* BARRA DE HERRAMIENTAS */}
            {/* ========================================= */}

            <div
              className="
                bg-white
                border border-slate-200
                shadow-sm

                rounded-xl
                2xl:rounded-2xl

                p-3
                2xl:p-5
              "
            >
              <div
                className="
                  flex flex-wrap
                  items-center
                  justify-between

                  gap-3
                  2xl:gap-4
                "
              >
                {/* BUSCADOR */}
                <div
                  className="
                    relative

                    flex-1
                    basis-[200px]
                    min-w-0
                    max-w-lg
                  "
                >
                  <Search
                    className="
                      absolute
                      left-3
                      top-1/2
                      -translate-y-1/2

                      w-4 h-4
                      2xl:w-5 2xl:h-5

                      text-slate-400
                      pointer-events-none
                    "
                  />

                  <input
                    type="text"
                    placeholder="Buscar profesor..."
                    aria-label="Buscar profesor"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="
                      w-full

                      h-10
                      2xl:h-12

                      pl-9
                      2xl:pl-11
                      pr-9

                      rounded-lg
                      2xl:rounded-xl

                      border border-slate-200
                      bg-slate-50/50

                      text-sm
                      text-slate-800
                      placeholder:text-slate-400

                      outline-none
                      focus:border-cyan-500
                      focus:ring-2
                      focus:ring-cyan-500/20
                      focus:bg-white

                      transition-colors
                    "
                  />

                  {/* LIMPIAR BUSCADOR */}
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
                        hover:text-slate-700
                        hover:bg-slate-100

                        transition-colors
                      "
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* NUEVO PROFESOR */}
                <Link
                  href="/admin/teachers/create"
                  className="
                    inline-flex items-center justify-center
                    gap-2

                    w-full sm:w-auto

                    min-h-10
                    2xl:min-h-12

                    px-4 py-2
                    2xl:px-6

                    rounded-lg
                    2xl:rounded-xl

                    bg-cyan-600
                    hover:bg-cyan-700

                    text-white
                    text-sm
                    font-semibold

                    shadow-sm
                    shrink-0

                    transition-colors
                    active:scale-[0.98]
                  "
                >
                  <Plus className="w-4 h-4 2xl:w-5 2xl:h-5 shrink-0" />
                  Nuevo profesor
                </Link>
              </div>
            </div>

            {/* ========================================= */}
            {/* ENCABEZADO DEL LISTADO */}
            {/* ========================================= */}

            {!loading && !error && teachers.length > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-base 2xl:text-xl font-bold text-slate-800">
                    Profesores registrados
                  </h2>

                  <p className="mt-0.5 text-xs 2xl:text-sm text-slate-500">
                    Gestioná la información de los profesores.
                  </p>
                </div>

                <div
                  className="
                    inline-flex items-center gap-1.5

                    px-2.5 py-1.5
                    2xl:px-3 2xl:py-2

                    rounded-lg

                    bg-white
                    border border-slate-200
                    shadow-sm

                    text-xs
                    2xl:text-sm
                    font-medium
                    text-slate-600
                  "
                >
                  <Users className="w-3.5 h-3.5 text-cyan-600" />

                  <span className="font-bold text-slate-800">
                    {search.trim()
                      ? `${filteredTeachers.length} de ${teachers.length}`
                      : teachers.length}
                  </span>

                  {teachers.length === 1 ? "profesor" : "profesores"}
                </div>
              </div>
            )}

            {/* ========================================= */}
            {/* ESTADO DE CARGA */}
            {/* ========================================= */}

            {loading ? (
              <div
                className="
                  bg-white
                  border border-slate-200
                  shadow-sm

                  rounded-2xl
                  2xl:rounded-3xl

                  px-4 py-10
                  2xl:py-16

                  flex flex-col
                  items-center
                  justify-center

                  text-center
                "
              >
                <div className="relative">
                  <div
                    className="
                      absolute inset-0

                      rounded-full
                      border-[3px]
                      border-cyan-200
                      border-t-cyan-600

                      animate-spin
                    "
                  />

                  <div
                    className="
                      w-16 h-16
                      2xl:w-20 2xl:h-20

                      rounded-full
                      bg-white

                      flex items-center justify-center
                      p-2
                    "
                  >
                    <img
                      src="/logo2.png"
                      alt="Instituto"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>

                <h2 className="mt-4 text-base 2xl:text-xl font-bold text-slate-900">
                  Cargando profesores...
                </h2>

                <p className="mt-1 text-xs 2xl:text-sm text-slate-500">
                  Aguarde unos segundos.
                </p>
              </div>
            ) : error ? (
              /* ========================================= */
              /* ESTADO DE ERROR */
              /* ========================================= */

              <div
                className="
                  bg-white
                  border border-red-200
                  rounded-2xl
                  shadow-sm

                  px-4 py-10
                  2xl:py-14

                  text-center
                "
              >
                <div
                  className="
                    w-12 h-12
                    mx-auto

                    rounded-xl
                    bg-red-50
                    text-red-600

                    flex items-center justify-center
                  "
                >
                  <AlertCircle className="w-6 h-6" />
                </div>

                <h2 className="mt-4 text-lg font-bold text-slate-800">
                  No se pudieron cargar los profesores
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  Ocurrió un error al obtener la información.
                </p>

                <button
                  type="button"
                  onClick={fetchTeachers}
                  className="
                    mt-5

                    inline-flex items-center justify-center

                    min-h-10
                    px-4 py-2

                    rounded-lg

                    bg-cyan-600
                    hover:bg-cyan-700

                    text-white
                    text-sm
                    font-semibold

                    transition-colors
                  "
                >
                  Intentar nuevamente
                </button>
              </div>
            ) : filteredTeachers.length === 0 ? (
              /* ========================================= */
              /* ESTADO VACÍO / SIN RESULTADOS */
              /* ========================================= */

              <div
                className="
                  bg-white
                  border border-slate-200
                  shadow-sm

                  rounded-2xl
                  2xl:rounded-3xl

                  px-4 py-10
                  lg:py-12
                  2xl:py-16

                  text-center
                "
              >
                <div
                  className="
                    w-14 h-14
                    2xl:w-20 2xl:h-20

                    mx-auto

                    rounded-2xl

                    bg-cyan-50
                    border border-cyan-100
                    text-cyan-600

                    flex items-center justify-center
                  "
                >
                  {search.trim() ? (
                    <Search className="w-7 h-7 2xl:w-10 2xl:h-10" />
                  ) : (
                    <GraduationCap className="w-7 h-7 2xl:w-10 2xl:h-10" />
                  )}
                </div>

                <h2
                  className="
                    mt-4
                    2xl:mt-6

                    text-lg
                    lg:text-xl
                    2xl:text-2xl

                    font-bold
                    text-slate-900
                  "
                >
                  {search.trim()
                    ? "No se encontraron profesores"
                    : "No hay profesores registrados"}
                </h2>

                <p
                  className="
                    mt-2
                    max-w-md mx-auto

                    text-sm
                    2xl:text-base

                    text-slate-500
                    leading-relaxed
                    [overflow-wrap:anywhere]
                  "
                >
                  {search.trim()
                    ? `No encontramos profesores que coincidan con "${search}".`
                    : "Todavía no se registró ningún profesor en el sistema."}
                </p>

                {search.trim() ? (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="
                      mt-5

                      inline-flex items-center justify-center
                      gap-2

                      min-h-10
                      px-4 py-2

                      rounded-lg

                      bg-slate-100
                      hover:bg-slate-200

                      text-slate-700
                      text-sm
                      font-semibold

                      transition-colors
                    "
                  >
                    <X className="w-4 h-4" />
                    Limpiar búsqueda
                  </button>
                ) : (
                  <Link
                    href="/admin/teachers/create"
                    className="
                      mt-5
                      2xl:mt-7

                      inline-flex items-center justify-center
                      gap-2

                      min-h-10
                      2xl:min-h-12

                      px-4 py-2
                      2xl:px-6

                      rounded-lg
                      2xl:rounded-xl

                      bg-cyan-600
                      hover:bg-cyan-700

                      text-white
                      text-sm
                      font-semibold

                      shadow-sm
                      transition-colors
                    "
                  >
                    <Plus className="w-4 h-4" />
                    Crear profesor
                  </Link>
                )}
              </div>
            ) : (
              /* ========================================= */
              /* GRILLA RESPONSIVE */
              /* ========================================= */

              <div
                className="
    grid
    grid-cols-1
    md:grid-cols-2
    2xl:grid-cols-3

    gap-3
    lg:gap-4
    2xl:gap-5

    items-stretch
  "
              >
                {filteredTeachers.map((teacher) => (
                  <TeacherCard
                    key={teacher.id}
                    teacher={teacher}
                    onDelete={handleDeleteTeacher}
                    deleting={deletingTeacherId === teacher.id}
                    deleteDisabled={deletingTeacherId !== null}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

/* ========================================= */
/* TEACHER CARD */
/* ========================================= */

function TeacherCard({
  teacher,
  onDelete,
  deleting,
  deleteDisabled,
}: {
  teacher: Teacher;
  onDelete: (teacherId: string) => void;
  deleting: boolean;
  deleteDisabled: boolean;
}) {
  // FORMATEAR FECHA SIN PROBLEMAS DE ZONA HORARIA
  const formatBirthDate = (date: string) => {
    if (!date) return "No especificado";

    const [year, month, day] = date.split("T")[0].split("-");

    const months = [
      "enero",
      "febrero",
      "marzo",
      "abril",
      "mayo",
      "junio",
      "julio",
      "agosto",
      "septiembre",
      "octubre",
      "noviembre",
      "diciembre",
    ];

    const monthName = months[Number(month) - 1];

    if (!year || !day || !monthName) {
      return "No especificado";
    }

    return `${day} de ${monthName} de ${year}`;
  };

  return (
    <article
      className="
        flex flex-col
        w-full min-w-0 h-full

        bg-white

        rounded-2xl
        2xl:rounded-[24px]

        border border-slate-200

        shadow-sm
        hover:shadow-md
        hover:border-cyan-200

        transition-all duration-200
        overflow-hidden
      "
    >
      {/* ========================================= */}
      {/* HEADER CARD */}
      {/* ========================================= */}

      <header
        className="
          flex items-center
          gap-3
          2xl:gap-4

          p-3.5
          2xl:p-5

          border-b border-slate-100
        "
      >
        {/* AVATAR */}
        <div
          className="
            w-11 h-11
            2xl:w-14 2xl:h-14

            rounded-xl
            2xl:rounded-2xl

            bg-cyan-50
            border border-cyan-100
            text-cyan-600

            flex items-center justify-center
            shrink-0
          "
        >
          <User className="w-5 h-5 2xl:w-7 2xl:h-7" />
        </div>

        {/* NOMBRE Y ESTADO */}
        <div className="flex-1 min-w-0">
          <span
            className="
              inline-flex items-center
              gap-1

              px-1.5 py-0.5
              2xl:px-2 2xl:py-1

              rounded-md

              bg-emerald-50
              border border-emerald-100
              text-emerald-700

              text-[10px]
              2xl:text-xs

              font-semibold
            "
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Activo
          </span>

          <h2
            className="
              mt-1

              text-base
              2xl:text-xl

              font-bold
              text-slate-900
              leading-snug

              [overflow-wrap:anywhere]
            "
          >
            {teacher.nombre} {teacher.apellido}
          </h2>
        </div>
      </header>

      {/* ========================================= */}
      {/* INFORMACIÓN DEL PROFESOR */}
      {/* ========================================= */}

      <div
        className="
          flex-1 min-w-0

          p-3.5
          2xl:p-5
        "
      >
        <div
          className="
            rounded-xl

            bg-slate-50
            border border-slate-100

            divide-y divide-slate-200/70
          "
        >
          {/* DNI */}
          <div
            className="
              flex items-center
              gap-2.5

              p-2.5
              2xl:p-3

              min-w-0
            "
          >
            <div
              className="
                w-8 h-8
                2xl:w-10 2xl:h-10

                rounded-lg

                bg-blue-100
                text-blue-700

                flex items-center justify-center
                shrink-0
              "
            >
              <IdCard className="w-4 h-4 2xl:w-5 2xl:h-5" />
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-[11px] 2xl:text-xs text-slate-500">DNI</p>

              <p
                className="
                  text-sm

                  font-semibold
                  text-slate-800

                  [overflow-wrap:anywhere]
                "
              >
                {teacher.dni}
              </p>
            </div>
          </div>

          {/* FECHA DE NACIMIENTO */}
          <div
            className="
              flex items-center
              gap-2.5

              p-2.5
              2xl:p-3

              min-w-0
            "
          >
            <div
              className="
                w-8 h-8
                2xl:w-10 2xl:h-10

                rounded-lg

                bg-cyan-100
                text-cyan-700

                flex items-center justify-center
                shrink-0
              "
            >
              <Calendar className="w-4 h-4 2xl:w-5 2xl:h-5" />
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-[11px] 2xl:text-xs text-slate-500">
                Fecha de nacimiento
              </p>

              <p
                className="
                  text-sm

                  font-semibold
                  text-slate-800

                  [overflow-wrap:anywhere]
                "
              >
                {formatBirthDate(teacher.fecha_nacimiento)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================= */}
      {/* FOOTER / ACCIONES */}
      {/* ========================================= */}

      <footer
        className="
          mt-auto
          shrink-0

          border-t border-slate-100
          bg-slate-50/50

          p-3.5
          2xl:p-5
        "
      >
        <div
          className="
            grid

            grid-cols-[repeat(auto-fit,minmax(min(100%,110px),1fr))]

            gap-2
            2xl:gap-3
          "
        >
          {/* EDITAR */}
          <Link
            href={`/admin/teachers/edit/${teacher.id}`}
            className="
              inline-flex items-center justify-center
              gap-1.5

              min-w-0
              min-h-9
              2xl:min-h-11

              px-2 py-2
              2xl:px-3

              rounded-lg
              2xl:rounded-xl

              bg-slate-900
              hover:bg-slate-800

              text-white
              text-xs
              2xl:text-sm
              font-semibold

              shadow-sm

              transition-colors
              active:scale-[0.98]
            "
          >
            <Pencil className="w-3.5 h-3.5 2xl:w-4 2xl:h-4 shrink-0" />
            Editar
          </Link>

          {/* ELIMINAR */}
          <button
            type="button"
            onClick={() => onDelete(teacher.id)}
            disabled={deleteDisabled}
            className="
              inline-flex items-center justify-center
              gap-1.5

              min-w-0
              min-h-9
              2xl:min-h-11

              px-2 py-2
              2xl:px-3

              rounded-lg
              2xl:rounded-xl

              bg-red-50
              hover:bg-red-100

              border border-red-200

              text-red-600
              text-xs
              2xl:text-sm
              font-semibold

              disabled:opacity-50
              disabled:cursor-not-allowed

              transition-colors
            "
          >
            {deleting ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
            ) : (
              <Trash2 className="w-3.5 h-3.5 2xl:w-4 2xl:h-4 shrink-0" />
            )}

            {deleting ? "Eliminando..." : "Eliminar"}
          </button>
        </div>
      </footer>
    </article>
  );
}
