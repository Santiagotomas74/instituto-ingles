"use client";

import { useState } from "react";
import Link from "next/link";

import {
  Mail,
  Phone,
  CalendarDays,
  GraduationCap,
  MessageSquare,
  Eye,
  EyeOff,
  Loader2,
} from "lucide-react";

import { FaWhatsapp } from "react-icons/fa";

type Inscription = {
  id: string;
  nombre: string;
  email: string;
  telefono: string;
  curso: string;
  mensaje: string;
  estado: "pendiente" | "visto";
  created_at: string;
};

type Props = {
  inscription: Inscription;
};

export default function InscriptionCard({ inscription }: Props) {
  const [estado, setEstado] = useState(inscription.estado);
  const [loading, setLoading] = useState(false);

  const handleMarcarComoVisto = async () => {
    if (loading) return;

    try {
      setLoading(true);

      const res = await fetch(
        `/api/admin/inscripciones/${inscription.id}/viewed`,
        {
          method: "PATCH",
        },
      );

      const data = await res.json();

      if (!res.ok || !data.success) {
        alert(data.message || "No se pudo marcar la inscripción como vista.");

        return;
      }

      setEstado("visto");
    } catch (error) {
      console.error("Error marcando inscripción como vista:", error);

      alert("Error al actualizar la inscripción.");
    } finally {
      setLoading(false);
    }
  };

  const getWhatsappNumber = (telefono: string) => {
    if (!telefono) return "";

    let number = telefono.replace(/\D/g, "");

    if (number.startsWith("54")) {
      if (number.startsWith("549")) {
        return number;
      }

      return `549${number.slice(2)}`;
    }

    if (number.startsWith("0")) {
      number = number.slice(1);
    }

    if (number.length === 10) {
      return `549${number}`;
    }

    if (number.length === 8) {
      return `54911${number}`;
    }

    return number;
  };

  const whatsappNumber = getWhatsappNumber(inscription.telefono);

  const formattedDate = new Date(inscription.created_at).toLocaleDateString(
    "es-AR",
  );

  const initials =
    inscription.nombre
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((name) => name[0])
      .join("")
      .toUpperCase() || "?";

  const isViewed = estado === "visto";

  return (
    <article
      className="
        @container
        flex flex-col
        h-full w-full min-w-0

        bg-white
        rounded-2xl
        2xl:rounded-[24px]

        border border-slate-200
        shadow-sm hover:shadow-md
        transition-shadow duration-200
        gap-0.5

        overflow-hidden
      "
    >
      {/* ========================================= */}
      {/* HEADER */}
      {/* ========================================= */}

      <header
        className="
          relative
          overflow-hidden

          bg-gradient-to-r
          from-blue-700
          to-cyan-600

          px-3.5 py-3.5
          2xl:px-5 2xl:py-5
          gap-2.5 
        

          text-white
        "
      >
        {/* DECORACIÓN */}
        <div
          aria-hidden="true"
          className="
            absolute
            -top-12 -right-12
            w-40 h-40
            rounded-full
            bg-white/10
            pointer-events-none
          
          "
        />

        <div className="relative flex items-start gap-2.5 mt-3 mb-2">
          {/* AVATAR */}
          <div
            className="
              w-10 h-10
              2xl:w-12 2xl:h-12

              rounded-xl

              bg-white/15
              border border-white/20

              flex items-center justify-center
              shrink-0

              font-bold
              text-sm 2xl:text-base
            "
          >
            {initials}
          </div>

          {/* INFORMACIÓN */}
          <div className="flex-1 min-w-0">
            <p className="text-[11px] 2xl:text-xs font-medium text-cyan-100">
              Solicitud de inscripción
            </p>

            <h2
              className="
                mt-0.5
                text-base
                2xl:text-xl

                font-bold
                leading-snug
                [overflow-wrap:anywhere]
              "
            >
              {inscription.nombre}
            </h2>

            <div
              className="
                mt-1.5
                flex items-center gap-1.5

                text-[11px]
                2xl:text-xs
                text-cyan-100
              "
            >
              <CalendarDays className="w-3.5 h-3.5 shrink-0" />

              {formattedDate}
            </div>
          </div>

          {/* ESTADO */}
          <span
            className={`
              inline-flex items-center
              gap-1
              px-2 py-1
              2xl:px-3 2xl:py-1.5

              rounded-lg
              border

              text-[11px]
              2xl:text-xs
              font-semibold
              shrink-0

              ${
                isViewed
                  ? "bg-emerald-700 border-emerald-500 text-emerald-300"
                  : "bg-yellow-400 border-yellow-300 text-yellow-100"
              }
            `}
          >
            {isViewed ? (
              <>
                <Eye className="w-3.5 h-3.5 shrink-0" />
                Visto
              </>
            ) : (
              <>
                <EyeOff className="w-3.5 h-3.5 shrink-0" />
                Nuevo
              </>
            )}
          </span>
        </div>
      </header>

      {/* ========================================= */}
      {/* CONTENIDO */}
      {/* ========================================= */}

      <div
        className="
          flex-1 min-w-0

          p-3.5
          2xl:p-5

          space-y-3
          2xl:space-y-4
        "
      >
        {/* DATOS DE CONTACTO */}
        <div
          className="
            rounded-xl
            bg-slate-50
            border border-slate-100

            divide-y divide-slate-200/70
          "
        >
          {/* EMAIL */}
          <div className="flex items-center gap-2.5 p-2.5 2xl:p-3">
            <div
              className="
                w-8 h-8
                2xl:w-9 2xl:h-9

                rounded-lg
                bg-blue-100 text-blue-700

                flex items-center justify-center
                shrink-0
              "
            >
              <Mail className="w-4 h-4" />
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-[11px] 2xl:text-xs text-slate-500">Email</p>

              <p
                className="
                  text-xs
                  2xl:text-sm
                  font-semibold text-slate-800
                  [overflow-wrap:anywhere]
                "
              >
                {inscription.email}
              </p>
            </div>
          </div>

          {/* TELÉFONO Y CURSO */}
          <div
            className="
              grid grid-cols-1
              @[420px]:grid-cols-2

              divide-y divide-slate-200/70
              @[420px]:divide-y-0
              @[420px]:divide-x
            "
          >
            {/* TELÉFONO */}
            <div className="flex items-center gap-2.5 p-2.5 2xl:p-3 min-w-0">
              <div
                className="
                  w-8 h-8
                  2xl:w-9 2xl:h-9

                  rounded-lg
                  bg-emerald-100 text-emerald-700

                  flex items-center justify-center
                  shrink-0
                "
              >
                <Phone className="w-4 h-4" />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-[11px] 2xl:text-xs text-slate-500">
                  Teléfono
                </p>

                <p className="text-xs 2xl:text-sm font-semibold text-slate-800 [overflow-wrap:anywhere]">
                  {inscription.telefono}
                </p>
              </div>
            </div>

            {/* CURSO */}
            <div className="flex items-center gap-2.5 p-2.5 2xl:p-3 min-w-0">
              <div
                className="
                  w-8 h-8
                  2xl:w-9 2xl:h-9

                  rounded-lg
                  bg-cyan-100 text-cyan-700

                  flex items-center justify-center
                  shrink-0
                "
              >
                <GraduationCap className="w-4 h-4" />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-[11px] 2xl:text-xs text-slate-500">
                  Curso de interés
                </p>

                <p className="text-xs 2xl:text-sm font-semibold text-slate-800 [overflow-wrap:anywhere]">
                  {inscription.curso || "No especificado"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================= */}
        {/* MENSAJE */}
        {/* ========================================= */}

        <div
          className="
            rounded-xl
            border border-slate-200
            bg-white

            p-3
            2xl:p-4
          "
        >
          <div className="flex items-center gap-1.5 mb-2">
            <MessageSquare className="w-3.5 h-3.5 text-slate-400" />

            <p className="text-xs font-semibold text-slate-500">Mensaje</p>
          </div>

          <p
            className="
              text-xs
              lg:text-sm

              leading-relaxed
              whitespace-pre-wrap
              [overflow-wrap:anywhere]

              text-slate-700
            "
          >
            {inscription.mensaje || "Sin mensaje"}
          </p>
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

          space-y-2
          2xl:space-y-3
        "
      >
        {/* CONTACTO */}
        <div className="grid grid-cols-1 @[260px]:grid-cols-2 gap-2">
          {/* EMAIL */}
          <Link
            href={`mailto:${inscription.email}`}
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

              bg-blue-600
              hover:bg-blue-700

              text-white
              font-semibold
              text-xs 2xl:text-sm

              transition-colors
              active:scale-[0.98]
            "
          >
            <Mail className="w-4 h-4 shrink-0" />

            <span>Enviar mail</span>
          </Link>

          {/* WHATSAPP */}
          {whatsappNumber ? (
            <Link
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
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

                bg-emerald-600
                hover:bg-emerald-700

                text-white
                font-semibold
                text-xs 2xl:text-sm

                transition-colors
                active:scale-[0.98]
              "
            >
              <FaWhatsapp className="w-4 h-4 shrink-0" />

              <span>WhatsApp</span>
            </Link>
          ) : (
            <button
              type="button"
              disabled
              className="
                inline-flex items-center justify-center
                gap-1.5
                min-h-9 2xl:min-h-11
                px-2 py-2
                rounded-lg 2xl:rounded-xl
                bg-slate-200 text-slate-400
                text-xs 2xl:text-sm
                font-semibold
                cursor-not-allowed
              "
            >
              <FaWhatsapp className="w-4 h-4" />
              WhatsApp
            </button>
          )}
        </div>

        {/* MARCAR COMO VISTO */}
        {!isViewed ? (
          <button
            type="button"
            onClick={handleMarcarComoVisto}
            disabled={loading}
            className="
              w-full
              min-h-9
              2xl:min-h-10

              flex items-center justify-center
              gap-2

              px-3 py-2
              rounded-lg
              2xl:rounded-xl

              bg-white
              border border-slate-200

              hover:bg-slate-100
              hover:border-slate-300

              text-slate-600
              font-semibold
              text-xs 2xl:text-sm

              disabled:opacity-50
              disabled:cursor-not-allowed

              transition-colors
            "
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Eye className="w-4 h-4" />
            )}

            {loading ? "Guardando..." : "Marcar como visto"}
          </button>
        ) : (
          <div
            className="
              w-full
              min-h-9
              2xl:min-h-10

              flex items-center justify-center
              gap-1.5

              rounded-lg
              2xl:rounded-xl

              border border-emerald-100
              bg-emerald-50

              text-emerald-700
              text-xs 2xl:text-sm
              font-medium
            "
          >
            <Eye className="w-3.5 h-3.5" />
            Inscripción revisada
          </div>
        )}
      </footer>
    </article>
  );
}
