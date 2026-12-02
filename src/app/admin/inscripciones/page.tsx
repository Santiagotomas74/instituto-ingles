import Link from "next/link";

import {
  MessageCircle,
  ArrowLeft,
  ClipboardList,
  AlertCircle,
} from "lucide-react";

import AdminSidebar from "../dashboard/components/AdminSidebar";
import AdminNavbar from "../dashboard/components/AdminNavbar";
import InscriptionCard from "./InscriptionCard";

type Inscription = {
  id: string;
  nombre: string;
  email: string;
  telefono: string;
  curso: string;
  mensaje: string;
  visto: boolean;
  created_at: string;
  estado: "pendiente" | "visto";
};

export default async function InscriptionsAdminPage() {
  let inscriptions: Inscription[] = [];
  let hasError = false;

  try {
    const res = await fetch(
      `${process.env.BACKEND_URL}/api/admin/inscripciones`,
      {
        cache: "no-store",
      },
    );

    if (!res.ok) {
      throw new Error("No se pudieron obtener las inscripciones.");
    }

    const data = await res.json();

    if (data.success === false) {
      throw new Error(
        data.message || "No se pudieron obtener las inscripciones.",
      );
    }

    inscriptions = data.inscriptions || [];
  } catch (error) {
    console.error("Error al obtener inscripciones:", error);

    hasError = true;
  }

  return (
    <main className="min-h-screen bg-slate-100 flex w-full min-w-0">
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
          <AdminNavbar />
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
          "
        >
          {/* DECORACIÓN IZQUIERDA */}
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

          {/* DECORACIÓN DERECHA */}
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

              max-w-[1600px]
              mx-auto

              flex flex-wrap
              items-center
              justify-between

              gap-4
              2xl:gap-6
            "
          >
            {/* TÍTULO E INFORMACIÓN */}
            <div className="flex items-start gap-3 2xl:gap-4 flex-1 basis-[240px] min-w-0">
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
                <ClipboardList
                  className="
                    w-6 h-6
                    2xl:w-8 2xl:h-8
                  "
                />
              </div>

              <div className="flex-1 min-w-0">
                <p
                  className="
                    text-[10px]
                    2xl:text-xs

                    text-cyan-300
                    font-semibold
                    uppercase
                    tracking-[0.15em]
                  "
                >
                  Administración
                </p>

                <h1
                  className="
                    mt-1

                    text-2xl
                    lg:text-3xl
                    2xl:text-4xl

                    font-bold text-white
                    leading-tight
                    tracking-tight
                  "
                >
                  Inscripciones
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
                  Gestioná todas las solicitudes enviadas desde el formulario de
                  inscripción del instituto.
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
        {/* SECCIÓN DE INSCRIPCIONES */}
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
              2xl:space-y-5
            "
          >
            {/* ========================================= */}
            {/* CABECERA DEL LISTADO */}
            {/* ========================================= */}

            {!hasError && inscriptions.length > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2
                    className="
                      text-base
                      2xl:text-xl

                      font-bold
                      text-slate-800
                    "
                  >
                    Solicitudes recibidas
                  </h2>

                  <p
                    className="
                      mt-0.5
                      text-xs
                      2xl:text-sm
                      text-slate-500
                    "
                  >
                    Administrá y contactá a los interesados.
                  </p>
                </div>

                {/* CONTADOR TOTAL */}
                <div
                  className="
                    inline-flex items-center gap-1.5

                    px-2.5 py-1.5
                    2xl:px-3 2xl:py-2

                    rounded-lg

                    bg-white
                    border border-slate-200

                    text-xs
                    2xl:text-sm
                    font-medium
                    text-slate-600

                    shadow-sm
                  "
                >
                  <ClipboardList className="w-3.5 h-3.5 text-cyan-600" />

                  <span className="font-bold text-slate-800">
                    {inscriptions.length}
                  </span>

                  {inscriptions.length === 1 ? "solicitud" : "solicitudes"}
                </div>
              </div>
            )}

            {/* ========================================= */}
            {/* ESTADO DE ERROR */}
            {/* ========================================= */}

            {hasError ? (
              <div
                className="
                  bg-white
                  border border-red-200
                  rounded-2xl

                  px-4 py-10
                  2xl:py-14

                  text-center
                  shadow-sm
                "
              >
                <div
                  className="
                    w-12 h-12
                    mx-auto

                    rounded-xl
                    bg-red-50 text-red-600

                    flex items-center justify-center
                  "
                >
                  <AlertCircle className="w-6 h-6" />
                </div>

                <h2 className="mt-4 text-lg font-bold text-slate-800">
                  No se pudieron cargar las inscripciones
                </h2>

                <p className="mt-2 text-sm text-slate-500 max-w-md mx-auto">
                  Ocurrió un error al obtener las solicitudes. Intentá
                  nuevamente más tarde.
                </p>

                <Link
                  href="/admin/dashboard"
                  className="
                    mt-5
                    inline-flex items-center justify-center
                    gap-2

                    min-h-9 px-4 py-2
                    rounded-lg

                    bg-cyan-600
                    hover:bg-cyan-700

                    text-white
                    text-xs font-semibold

                    transition-colors
                  "
                >
                  <ArrowLeft className="w-4 h-4" />
                  Volver al panel
                </Link>
              </div>
            ) : inscriptions.length === 0 ? (
              /* ========================================= */
              /* ESTADO VACÍO */
              /* ========================================= */

              <div
                className="
                  bg-white
                  rounded-2xl
                  2xl:rounded-3xl

                  border border-slate-200
                  shadow-sm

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
                  <MessageCircle
                    className="
                      w-7 h-7
                      2xl:w-10 2xl:h-10
                    "
                  />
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
                  No hay inscripciones todavía
                </h2>

                <p
                  className="
                    mt-2

                    text-xs
                    lg:text-sm
                    2xl:text-base

                    text-slate-500
                    leading-relaxed

                    max-w-lg
                    mx-auto
                  "
                >
                  Aún no se recibió ninguna solicitud de inscripción desde la
                  página web. Cuando los usuarios completen el formulario
                  aparecerán aquí automáticamente.
                </p>

                <Link
                  href="/"
                  className="
                    mt-5
                    2xl:mt-7

                    inline-flex items-center justify-center
                    gap-2

                    min-h-9
                    2xl:min-h-11

                    px-4 py-2
                    2xl:px-5

                    rounded-lg
                    2xl:rounded-xl

                    bg-cyan-600
                    hover:bg-cyan-700

                    text-white
                    text-xs
                    2xl:text-sm
                    font-semibold

                    shadow-sm
                    transition-colors
                  "
                >
                  <ArrowLeft className="w-4 h-4" />
                  Volver al sitio
                </Link>
              </div>
            ) : (
              /* ========================================= */
              /* GRILLA RESPONSIVE */
              /* ========================================= */

              <div
                className="
                  grid
                  grid-cols-[repeat(auto-fit,minmax(min(100%,360px),1fr))]

                  gap-3
                  lg:gap-4
                  2xl:gap-5

                  items-stretch
                "
              >
                {inscriptions.map((inscription) => (
                  <InscriptionCard
                    key={inscription.id}
                    inscription={inscription}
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
