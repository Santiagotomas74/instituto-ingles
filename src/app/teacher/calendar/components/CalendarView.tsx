"use client";

import { useState, useMemo } from "react";
import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Clock,
  School,
  Calendar as CalendarIcon,
  Sparkles,
} from "lucide-react";
import { CalendarEvent } from "../types";

type Props = {
  events: CalendarEvent[];
  onEventClick?: (event: CalendarEvent) => void;
};

// Parsea una fecha YYYY-MM-DD o ISO como fecha LOCAL.
function parseLocalDate(dateString: string): Date {
  if (!dateString) return new Date();

  const dateOnly = dateString.split("T")[0];
  const [year, month, day] = dateOnly.split("-").map(Number);

  return new Date(year, month - 1, day);
}

// Genera una clave única de comparación local.
function getDateKey(date: Date): string {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

export default function CalendarView({ events, onEventClick }: Props) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const today = new Date();

  const monthName = currentDate.toLocaleDateString("es-AR", {
    month: "long",
    year: "numeric",
  });

  // Navegación
  const previousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const goToToday = () => {
    const now = new Date();
    setCurrentDate(now);
    setSelectedDate(now);
  };

  // Agrupar eventos por fecha.
  const eventsByDateMap = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();

    events.forEach((event) => {
      const date = parseLocalDate(event.fecha);
      const key = getDateKey(date);

      if (!map.has(key)) {
        map.set(key, []);
      }

      map.get(key)!.push(event);
    });

    return map;
  }, [events]);

  // Generar grilla completa del calendario.
  const calendarDays = useMemo(() => {
    const firstDayOfWeek = new Date(year, month, 1).getDay();
    const totalDaysInMonth = new Date(year, month + 1, 0).getDate();
    const prevMonthDays = new Date(year, month, 0).getDate();

    const days = [];

    // Días del mes anterior.
    for (let i = firstDayOfWeek - 1; i >= 0; i--) {
      days.push({
        dayNumber: prevMonthDays - i,
        isCurrentMonth: false,
        date: new Date(year, month - 1, prevMonthDays - i),
      });
    }

    // Días del mes actual.
    for (let i = 1; i <= totalDaysInMonth; i++) {
      days.push({
        dayNumber: i,
        isCurrentMonth: true,
        date: new Date(year, month, i),
      });
    }

    // Días del mes siguiente.
    const remainingDays = (7 - (days.length % 7)) % 7;

    for (let i = 1; i <= remainingDays; i++) {
      days.push({
        dayNumber: i,
        isCurrentMonth: false,
        date: new Date(year, month + 1, i),
      });
    }

    return days;
  }, [year, month]);

  const selectedDateKey = getDateKey(selectedDate);
  const selectedDayEvents = eventsByDateMap.get(selectedDateKey) ?? [];

  const selectedDateFormatted = selectedDate.toLocaleDateString("es-AR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  const selectDay = (date: Date, isCurrentMonth: boolean) => {
    setSelectedDate(date);

    if (!isCurrentMonth) {
      setCurrentDate(new Date(date.getFullYear(), date.getMonth(), 1));
    }
  };

  return (
    <section className="w-full min-w-0">
      <div className="rounded-2xl border border-slate-200/80 bg-white p-3 shadow-sm sm:p-4 lg:p-5 xl:rounded-3xl xl:p-6">
        {/* CABECERA Y CONTROLES */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 sm:mb-5 xl:mb-6">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 sm:h-10 sm:w-10 xl:h-11 xl:w-11">
              <CalendarDays size={20} />
            </div>

            <div className="min-w-0">
              <span className="mb-0.5 block text-[9px] font-bold uppercase tracking-[0.12em] text-blue-600 sm:text-[10px]">
                Calendario académico
              </span>

              <h2 className="truncate text-base font-bold capitalize leading-tight text-slate-900 sm:text-lg lg:text-xl xl:text-2xl">
                {monthName}
              </h2>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={goToToday}
              className="h-8 rounded-lg border border-slate-200 bg-white px-2.5 text-[11px] font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 sm:h-9 sm:px-3.5 sm:text-xs"
            >
              Hoy
            </button>

            <button
              type="button"
              onClick={previousMonth}
              aria-label="Mes anterior"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 sm:h-9 sm:w-9"
            >
              <ChevronLeft size={17} />
            </button>

            <button
              type="button"
              onClick={nextMonth}
              aria-label="Mes siguiente"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 sm:h-9 sm:w-9"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>

        {/* DÍAS DE LA SEMANA */}
        <div className="mb-1 grid grid-cols-7 gap-1 text-center sm:mb-2 sm:gap-1.5 lg:gap-2">
          {["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"].map((day) => (
            <div
              key={day}
              className="py-1.5 text-[9px] font-bold uppercase tracking-wider text-slate-400 sm:py-2 sm:text-[10px] lg:text-xs"
            >
              {day}
            </div>
          ))}
        </div>

        {/* GRILLA DEL CALENDARIO */}
        <div className="grid grid-cols-7 gap-1 sm:gap-1.5 lg:gap-2">
          {calendarDays.map((cell, index) => {
            const cellKey = getDateKey(cell.date);
            const dayEvents = eventsByDateMap.get(cellKey) ?? [];

            const isToday =
              cell.isCurrentMonth &&
              today.getDate() === cell.dayNumber &&
              today.getMonth() === cell.date.getMonth() &&
              today.getFullYear() === cell.date.getFullYear();

            const isSelected = cellKey === selectedDateKey;

            return (
              <button
                type="button"
                key={index}
                onClick={() => selectDay(cell.date, cell.isCurrentMonth)}
                aria-label={`${cell.dayNumber} de ${cell.date.toLocaleDateString(
                  "es-AR",
                  {
                    month: "long",
                    year: "numeric",
                  },
                )}, ${dayEvents.length} eventos`}
                aria-pressed={isSelected}
                className={`
                  group relative flex min-w-0 flex-col items-center
                  justify-between overflow-hidden rounded-lg border
                  p-1 text-left transition-all duration-150
                  min-h-[48px]
                  sm:min-h-[65px] sm:rounded-xl sm:p-1.5
                  lg:min-h-[78px] lg:p-2
                  xl:min-h-[120px] xl:rounded-2xl
                  ${
                    isSelected
                      ? "border-blue-500 bg-blue-50/70 ring-1 ring-blue-500"
                      : cell.isCurrentMonth
                        ? "border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50"
                        : "border-slate-100 bg-slate-50/60"
                  }
                `}
              >
                {/* NÚMERO DEL DÍA */}
                <div className="flex w-full items-center justify-between">
                  <span
                    className={`
                      flex h-6 w-6 shrink-0 items-center justify-center
                      rounded-full text-[10px] font-semibold
                      transition-colors
                      sm:h-7 sm:w-7 sm:text-xs
                      ${
                        isToday
                          ? "bg-blue-600 font-bold text-white shadow-sm"
                          : cell.isCurrentMonth
                            ? isSelected
                              ? "bg-blue-100 text-blue-700"
                              : "text-slate-700"
                            : "text-slate-300"
                      }
                    `}
                  >
                    {cell.dayNumber}
                  </span>

                  {/* CONTADOR: SOLO MONITORES GRANDES */}
                  <span className="hidden rounded-md bg-blue-50 px-1.5 py-0.5 text-[9px] font-bold text-blue-600 xl:inline-flex">
                    {dayEvents.length > 0 ? dayEvents.length : ""}
                  </span>
                </div>

                {/* INDICADORES PARA NOTEBOOK Y PC PEQUEÑA */}
                <div className="flex min-h-[10px] items-center justify-center gap-1 py-1 xl:hidden">
                  {dayEvents.slice(0, 4).map((event) => (
                    <span
                      key={event.id}
                      className={`h-1.5 w-1.5 rounded-full ${
                        isSelected ? "bg-blue-700" : "bg-blue-500"
                      }`}
                    />
                  ))}

                  {dayEvents.length > 4 && (
                    <span className="text-[8px] font-bold leading-none text-blue-700">
                      +
                    </span>
                  )}
                </div>

                {/* EVENTOS DETALLADOS: SOLO MONITORES GRANDES */}
                <div className="hidden w-full flex-1 space-y-1 overflow-y-auto pt-1 xl:block">
                  {dayEvents.map((event) => (
                    <div
                      key={event.id}
                      role="button"
                      tabIndex={0}
                      onClick={(e) => {
                        e.stopPropagation();
                        onEventClick?.(event);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          e.stopPropagation();
                          onEventClick?.(event);
                        }
                      }}
                      className="
                        cursor-pointer rounded-lg border border-blue-100
                        bg-blue-50/80 p-1.5 text-blue-900
                        transition hover:border-blue-200 hover:bg-blue-100
                      "
                    >
                      <p className="truncate text-[10px] font-semibold leading-tight">
                        {event.titulo}
                      </p>

                      <div className="mt-0.5 flex flex-col gap-0.5 text-[9px] text-blue-600/90">
                        {event.hora && (
                          <span className="flex items-center gap-1 truncate">
                            <Clock size={9} className="shrink-0" />
                            {event.hora}
                          </span>
                        )}

                        {event.classroom_nombre && (
                          <span className="flex items-center gap-1 truncate">
                            <School size={9} className="shrink-0" />
                            <span className="truncate">
                              {event.classroom_nombre}
                            </span>
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* INDICADOR DE SELECCIÓN */}
                {isSelected && (
                  <span className="absolute bottom-1 left-1/2 hidden h-0.5 w-5 -translate-x-1/2 rounded-full bg-blue-600 xl:block" />
                )}
              </button>
            );
          })}
        </div>

        {/* AGENDA DEL DÍA SELECCIONADO
            Visible en móviles, notebooks y PC pequeñas.
            En monitores grandes los eventos aparecen dentro del calendario.
        */}
        <div className="mt-4 border-t border-slate-100 pt-4 sm:mt-5 sm:pt-5 xl:hidden">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex min-w-0 items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-600 sm:text-sm">
              <CalendarIcon size={15} className="shrink-0 text-blue-600" />
              <span className="truncate capitalize">
                {selectedDateFormatted}
              </span>
            </h3>

            <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-semibold text-slate-500 sm:text-xs">
              {selectedDayEvents.length}{" "}
              {selectedDayEvents.length === 1 ? "evento" : "eventos"}
            </span>
          </div>

          {selectedDayEvents.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-6 text-center sm:py-7">
              <Sparkles size={20} className="mx-auto mb-2 text-slate-300" />

              <p className="text-xs font-medium text-slate-500">
                Sin actividades programadas para esta fecha
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-3">
              {selectedDayEvents.map((event) => (
                <button
                  type="button"
                  key={event.id}
                  onClick={() => onEventClick?.(event)}
                  className="
                    flex min-w-0 items-start gap-3 rounded-xl
                    border border-slate-200 bg-white p-3 text-left
                    transition hover:border-blue-200 hover:bg-blue-50/30
                    active:bg-blue-50
                  "
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                    <CalendarDays size={17} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="break-words text-xs font-bold leading-snug text-slate-900 sm:text-sm">
                      {event.titulo}
                    </p>

                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                      {event.hora && (
                        <span className="flex items-center gap-1 rounded-md bg-blue-50 px-2 py-1 text-[10px] font-semibold text-blue-700 sm:text-xs">
                          <Clock size={11} />
                          {event.hora}
                        </span>
                      )}

                      {event.classroom_nombre && (
                        <span className="flex min-w-0 items-center gap-1 text-[10px] text-slate-500 sm:text-xs">
                          <School
                            size={12}
                            className="shrink-0 text-slate-400"
                          />
                          <span className="truncate">
                            {event.classroom_nombre}
                          </span>
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
