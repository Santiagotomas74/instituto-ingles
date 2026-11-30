"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
  ArrowLeft,
  Calendar,
  CreditCard,
  UserCircle2,
  BookOpen,
  GraduationCap,
  User,
} from "lucide-react";

import { StudentProfile } from "./Profile";

type Props = {
  profile: StudentProfile;
};

type Field = {
  icon: typeof User;
  label: string;
  value: string;
};

export default function ProfileOverview({ profile }: Props) {
  const { t, i18n } = useTranslation();

  const fields: Field[] = [
    {
      icon: CreditCard,
      label: t("profile.personal_info.dni"),
      value: profile.dni || "-",
    },
    {
      icon: Calendar,
      label: t("profile.personal_info.birth_date"),
      value: profile.fecha_nacimiento
        ? new Date(profile.fecha_nacimiento).toLocaleDateString(
            i18n.language || "es-AR",
          )
        : "-",
    },
  ];

  return (
    <div className="space-y-5 xl:space-y-6">
      {/* Perfil principal */}
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-sm relative overflow-hidden">
        {/* Banner */}
        <div className="h-24 sm:h-32 bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 relative">
          <div className="absolute inset-0 bg-black/5" />
        </div>

        <div className="p-4 sm:p-6 lg:p-8 pt-0 relative">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
            {/* Avatar e información */}
            <div className="flex flex-col sm:flex-row items-center sm:items-end gap-4 sm:gap-5 -mt-12 sm:-mt-14 text-center sm:text-left">
              <div className="relative shrink-0">
                {profile.avatar_url ? (
                  <img
                    src={profile.avatar_url}
                    alt={`${profile.nombre} ${profile.apellido}`}
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl sm:rounded-3xl object-cover border-4 border-white shadow-md bg-white"
                  />
                ) : (
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl sm:rounded-3xl bg-slate-100 border-4 border-white shadow-md flex items-center justify-center">
                    <UserCircle2 className="w-16 h-16 text-slate-300" />
                  </div>
                )}

                <span
                  className="absolute bottom-1 right-1 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full shadow-sm"
                  title={t("profile.header.active_student")}
                />
              </div>

              <div className="pb-1 min-w-0">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-xs font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    {t("profile.header.active_student")}
                  </span>

                  {profile.nivel && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200/80 text-cyan-700 text-xs font-semibold">
                      <GraduationCap size={14} />
                      {t("profile.header.level", {
                        level: profile.nivel,
                      })}
                    </span>
                  )}
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {profile.nombre} {profile.apellido}
                </h1>

                {profile.teacher && (
                  <div className="mt-2 flex items-center justify-center sm:justify-start gap-2 text-sm text-slate-600">
                    <BookOpen size={16} className="text-slate-400 shrink-0" />
                    <span>
                      {t("profile.header.teacher")}:{" "}
                      <strong className="font-semibold text-slate-900">
                        {profile.teacher}
                      </strong>
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Volver al panel */}
            <Link
              href="/student/dashboard"
              className="shrink-0 w-full lg:w-auto h-10 sm:h-11 px-5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 active:bg-slate-100 flex items-center justify-center gap-2.5 transition-all text-slate-700 font-semibold text-xs sm:text-sm shadow-sm hover:shadow-md hover:border-slate-300 group"
            >
              <ArrowLeft
                size={18}
                className="text-slate-400 group-hover:-translate-x-1 group-hover:text-slate-600 transition-transform"
              />
              <span>{t("profile.header.back_to_panel")}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Información personal */}
      <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-sm p-4 sm:p-6 lg:p-8">
        <div className="mb-5 sm:mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            {t("profile.personal_info.title")}
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            {t("profile.personal_info.description")}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          {fields.map((field) => {
            const Icon = field.icon;

            return (
              <div
                key={field.label}
                className="flex items-center gap-3 p-3 sm:p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-blue-100 hover:shadow-sm transition-all"
              >
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-blue-600 flex items-center justify-center shrink-0 shadow-sm">
                  <Icon size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs sm:text-sm font-medium text-slate-500">
                    {field.label}
                  </p>

                  <p className="mt-0.5 text-sm sm:text-base font-semibold text-slate-900 truncate">
                    {field.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
