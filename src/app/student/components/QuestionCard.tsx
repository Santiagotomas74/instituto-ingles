"use client";

import Link from "next/link";

import { MessageCircle, ChevronRight, Clock3 } from "lucide-react";

import { formatDistanceToNow } from "date-fns";
import { es, enUS } from "date-fns/locale";
import { useTranslation } from "react-i18next";

import type { Question } from "./Questions";

type Props = {
  question: Question;
};

export default function QuestionCard({ question }: Props) {
  const { t, i18n } = useTranslation();

  const dateLocale = i18n.language.startsWith("en") ? enUS : es;

  const formattedDate = formatDistanceToNow(new Date(question.created_at), {
    addSuffix: true,
    locale: dateLocale,
  });

  const initials =
    `${question.student_name?.[0] || ""}${
      question.student_lastname?.[0] || ""
    }`.toUpperCase() || "U";

  return (
    <Link
      href={`?tab=questions&question=${question.id}`}
      scroll={false}
      className="
        group block w-full min-w-0
        bg-white
        rounded-xl 2xl:rounded-2xl
        border border-slate-200
        hover:border-cyan-300
        shadow-sm hover:shadow-md
        transition-all duration-200
        overflow-hidden
        focus-visible:outline-none
        focus-visible:ring-2
        focus-visible:ring-cyan-500
      "
    >
      <article className="p-3 sm:p-4 2xl:p-5">
        {/* CONTENIDO PRINCIPAL */}
        <div className="flex items-start gap-3">
          {/* ICONO */}
          <div
            className="
              hidden sm:flex
              w-9 h-9
              2xl:w-11 2xl:h-11
              rounded-lg 2xl:rounded-xl
              bg-cyan-50 text-cyan-600
              border border-cyan-100
              items-center justify-center
              shrink-0
            "
          >
            <MessageCircle className="w-4 h-4 2xl:w-5 2xl:h-5" />
          </div>

          {/* TÍTULO Y DESCRIPCIÓN */}
          <div className="flex-1 min-w-0">
            <h3
              className="
                text-sm lg:text-base 2xl:text-lg
                font-bold text-slate-800
                group-hover:text-cyan-600
                transition-colors
                leading-snug
                line-clamp-2
                [overflow-wrap:anywhere]
              "
            >
              {question.titulo}
            </h3>

            <p
              className="
                mt-1
                text-xs lg:text-sm
                text-slate-500
                leading-relaxed
                line-clamp-2
                [overflow-wrap:anywhere]
              "
            >
              {question.contenido}
            </p>
          </div>

          {/* FLECHA */}
          <ChevronRight
            className="
              w-4 h-4 2xl:w-5 2xl:h-5
              text-slate-400
              group-hover:text-cyan-600
              group-hover:translate-x-0.5
              transition-all
              shrink-0 mt-0.5
            "
          />
        </div>

        {/* FOOTER */}
        <div
          className="
            flex flex-wrap items-center justify-between
            gap-x-3 gap-y-2
            mt-3 pt-2.5
            2xl:mt-4 2xl:pt-3
            border-t border-slate-100
          "
        >
          {/* AUTOR */}
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <div
              className="
                w-7 h-7
                2xl:w-9 2xl:h-9
                rounded-full
                bg-slate-100 text-slate-600
                border border-slate-200
                flex items-center justify-center
                text-[10px] 2xl:text-xs
                font-bold shrink-0
              "
            >
              {initials}
            </div>

            <div className="min-w-0">
              <p
                className="
                  font-semibold text-slate-700
                  text-xs 2xl:text-sm
                  truncate
                "
              >
                {question.student_name} {question.student_lastname}
              </p>

              <div
                className="
                  flex items-center gap-1
                  text-[11px] 2xl:text-xs
                  text-slate-500
                  mt-0.5
                "
              >
                <Clock3 className="w-3 h-3 shrink-0" />

                <span className="capitalize truncate">{formattedDate}</span>
              </div>
            </div>
          </div>

          {/* CANTIDAD DE RESPUESTAS */}
          <div
            className="
              inline-flex items-center gap-1.5
              px-2 py-1
              2xl:px-3 2xl:py-1.5
              rounded-lg
              bg-cyan-50 text-cyan-700
              border border-cyan-100
              text-[11px] 2xl:text-xs
              font-semibold
              shrink-0
            "
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0" />

            <span>
              {question.replies}{" "}
              {question.replies === 1
                ? t("questions.reply_one")
                : t("questions.reply_other")}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
