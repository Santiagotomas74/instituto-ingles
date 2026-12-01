"use client";

import { useState, useMemo } from "react";

import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Clock,
  BookOpen,
  Calendar as CalendarIcon,
  Sparkles,
} from "lucide-react";

export type CalendarEvent = {
  id: string;
  titulo: string;
  fecha: string;
  hora?: string;
  classroom_nombre?: string;
};

type Props = {
  events: CalendarEvent[];
  onEventClick?: (event: CalendarEvent) => void;
};

function parseLocalDate(dateString: string): Date {
  if (!dateString) {
    return new Date();
  }

  const dateOnly = dateString.split("T")[0];

  const [year, month, day] = dateOnly.split("-").map(Number);

  return new Date(year, month - 1, day);
}

function getDateKey(date: Date): string {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

export default function CalendarView({ events, onEventClick }: Props) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const today = new Date();

  // NOMBRE DEL MES
  const monthName = currentDate.toLocaleDateString("es-AR", {
    month: "long",
    year: "numeric",
  });

  // NAVEGACIÓN ENTRE MESES
  const previousMonth = () => {
    const prev = new Date(year, month - 1, 1);
    setCurrentDate(prev);
  };

  const nextMonth = () => {
    const next = new Date(year, month + 1, 1);
    setCurrentDate(next);
  };

  const goToToday = () => {
    const now = new Date();

    setCurrentDate(now);
    setSelectedDate(now);
  };

  // AGRUPAR EVENTOS POR FECHA
  const eventsByDateMap = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();

    events.forEach((event) => {
      const d = parseLocalDate(event.fecha);
      const key = getDateKey(d);

      if (!map.has(key)) {
        map.set(key, []);
      }

      map.get(key)!.push(event);
    });

    return map;
  }, [events]);

  // GENERACIÓN DE LA GRILLA DEL CALENDARIO
  const calendarDays = useMemo(() => {
    const firstDayOfWeek = new Date(year, month, 1).getDay();
    const totalDaysInMonth = new Date(year, month + 1, 0).getDate();
    const prevMonthDays = new Date(year, month, 0).getDate();

    const days = [];

    // DÍAS DEL MES ANTERIOR
    for (let i = firstDayOfWeek - 1; i >= 0; i--) {
      days.push({
        dayNumber: prevMonthDays - i,
        isCurrentMonth: false,
        date: new Date(year, month - 1, prevMonthDays - i),
      });
    }

    // DÍAS DEL MES ACTUAL
    for (let i = 1; i <= totalDaysInMonth; i++) {
      days.push({
        dayNumber: i,
        isCurrentMonth: true,
        date: new Date(year, month, i),
      });
    }

    // DÍAS DEL MES SIGUIENTE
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

  // EVENTOS DEL DÍA SELECCIONADO
  const selectedDateKey = getDateKey(selectedDate);

  const selectedDayEvents = eventsByDateMap.get(selectedDateKey) ?? [];

  const selectedDateFormatted = selectedDate.toLocaleDateString("es-AR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <section className="w-full min-w-0">
      <div
        className="
          min-w-0
          bg-white
          rounded-2xl xl:rounded-[28px] 2xl:rounded-3xl
          shadow-sm
          border border-slate-100
          p-3 sm:p-4 lg:p-5 2xl:p-7
        "
      >
        {/* ENCABEZADO Y CONTROLES */}
        <div
          className="
            flex items-center justify-between
            gap-2 sm:gap-3
            mb-3 sm:mb-4 xl:mb-5 2xl:mb-6
          "
        >
          <div className="flex items-center gap-1.5 sm:gap-2 2xl:gap-2.5 min-w-0">
            <div
              className="
                w-8 h-8
                sm:w-9 sm:h-9
                2xl:w-10 2xl:h-10
                rounded-lg xl:rounded-xl
                bg-cyan-100 text-cyan-700
                flex items-center justify-center
                shrink-0
              "
            >
              <CalendarDays
                className="
                  w-4 h-4
                  sm:w-[18px] sm:h-[18px]
                  2xl:w-5 2xl:h-5
                "
              />
            </div>

            <h2
              className="
                text-sm sm:text-lg xl:text-xl 2xl:text-2xl
                font-bold text-slate-800
                capitalize leading-tight
              "
            >
              {monthName}
            </h2>
          </div>

          {/* CONTROLES DE NAVEGACIÓN */}
          <div className="flex items-center gap-1 sm:gap-1.5 2xl:gap-2 shrink-0">
            <button
              type="button"
              onClick={goToToday}
              className="
                px-2 sm:px-2.5 2xl:px-3.5
                h-7 sm:h-8 2xl:h-9
                rounded-lg xl:rounded-xl
                border border-slate-200
                hover:bg-slate-50
                text-slate-700 font-semibold
                text-[11px] sm:text-xs
                transition-colors
              "
            >
              Hoy
            </button>

            <button
              type="button"
              onClick={previousMonth}
              aria-label="Mes anterior"
              className="
                w-7 h-7
                sm:w-8 sm:h-8
                2xl:w-9 2xl:h-9
                rounded-lg xl:rounded-xl
                border border-slate-200
                hover:bg-slate-50
                text-slate-600
                flex items-center justify-center
                transition-colors
              "
            >
              <ChevronLeft className="w-4 h-4 2xl:w-[18px] 2xl:h-[18px]" />
            </button>

            <button
              type="button"
              onClick={nextMonth}
              aria-label="Mes siguiente"
              className="
                w-7 h-7
                sm:w-8 sm:h-8
                2xl:w-9 2xl:h-9
                rounded-lg xl:rounded-xl
                border border-slate-200
                hover:bg-slate-50
                text-slate-600
                flex items-center justify-center
                transition-colors
              "
            >
              <ChevronRight className="w-4 h-4 2xl:w-[18px] 2xl:h-[18px]" />
            </button>
          </div>
        </div>

        {/* DÍAS DE LA SEMANA */}
        <div
          className="
            grid grid-cols-7
            gap-1 sm:gap-1.5 2xl:gap-2
            mb-1 xl:mb-2
            text-center
          "
        >
          {["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"].map((day) => (
            <div
              key={day}
              className="
                  text-[9px] sm:text-[10px] xl:text-xs
                  font-bold text-slate-400
                  uppercase tracking-wider
                  py-1
                "
            >
              {day}
            </div>
          ))}
        </div>

        {/* GRILLA DEL CALENDARIO */}
        <div
          className="
            grid grid-cols-7
            gap-1 sm:gap-1.5 2xl:gap-2
          "
        >
          {calendarDays.map((cell) => {
            const cellKey = getDateKey(cell.date);

            const dayEvents = eventsByDateMap.get(cellKey) ?? [];

            const isToday =
              cell.isCurrentMonth &&
              today.getDate() === cell.dayNumber &&
              today.getMonth() === cell.date.getMonth() &&
              today.getFullYear() === cell.date.getFullYear();

            const isSelected = cellKey === selectedDateKey;

            const selectDay = () => {
              setSelectedDate(cell.date);

              if (!cell.isCurrentMonth) {
                setCurrentDate(
                  new Date(cell.date.getFullYear(), cell.date.getMonth(), 1),
                );
              }
            };

            return (
              <div
                key={cellKey}
                className={`
                  relative min-w-0
                  flex flex-col

                  h-[48px]
                  sm:h-[62px]
                  lg:h-[76px]
                  xl:h-[122px]
                  2xl:h-[145px]

                  rounded-lg xl:rounded-xl 2xl:rounded-2xl

                  p-1 sm:p-1.5 2xl:p-2.5

                  border transition-all
                  cursor-pointer select-none
                  overflow-hidden

                  ${
                    isSelected
                      ? "ring-1 xl:ring-2 ring-cyan-600 border-cyan-600 bg-cyan-50/40"
                      : cell.isCurrentMonth
                        ? "bg-white border-slate-200/80 hover:border-cyan-300"
                        : "bg-slate-50/50 border-slate-100/60 text-slate-300"
                  }
                `}
                onClick={selectDay}
              >
                {/* CABECERA DEL DÍA */}
                <div className="w-full flex items-center justify-between gap-0.5 shrink-0">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      selectDay();
                    }}
                    aria-pressed={isSelected}
                    aria-current={isToday ? "date" : undefined}
                    aria-label={cell.date.toLocaleDateString("es-AR", {
                      weekday: "long",
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                    className={`
                      text-[10px] sm:text-xs xl:text-sm
                      font-semibold

                      inline-flex items-center justify-center

                      w-5 h-5
                      sm:w-6 sm:h-6
                      xl:w-7 xl:h-7
                      2xl:w-8 2xl:h-8

                      rounded-full shrink-0
                      transition-all

                      ${
                        isToday
                          ? "bg-cyan-600 text-white shadow-xs font-bold"
                          : cell.isCurrentMonth
                            ? "text-slate-700"
                            : "text-slate-300"
                      }
                    `}
                  >
                    {cell.dayNumber}
                  </button>

                  {/* CONTADOR DE EVENTOS */}
                  {dayEvents.length > 0 && (
                    <span
                      className="
                        hidden lg:inline-flex
                        items-center justify-center
                        text-[9px] 2xl:text-[10px]
                        font-bold text-cyan-600
                        bg-cyan-50
                        px-1.5 py-0.5
                        rounded-md shrink-0
                      "
                    >
                      {dayEvents.length}
                    </span>
                  )}
                </div>

                {/* VISTA COMPACTA: MOBILE Y PC PEQUEÑAS */}
                <div
                  className="
                    flex xl:hidden
                    items-center justify-center
                    gap-0.5 sm:gap-1
                    min-h-[10px]
                    mt-auto pb-1
                  "
                >
                  {dayEvents.length > 0 && (
                    <>
                      {dayEvents.slice(0, 3).map((_, i) => (
                        <span
                          key={i}
                          className={`
                            w-1 h-1
                            sm:w-1.5 sm:h-1.5
                            rounded-full shrink-0

                            ${isSelected ? "bg-cyan-700" : "bg-cyan-500"}
                          `}
                        />
                      ))}

                      {dayEvents.length > 3 && (
                        <span className="text-[9px] font-bold text-cyan-700 leading-none">
                          +
                        </span>
                      )}
                    </>
                  )}
                </div>

                {/* VISTA DESKTOP GRANDE */}
                <div
                  className="
                    hidden xl:block
                    w-full min-w-0 min-h-0
                    flex-1
                    space-y-1 2xl:space-y-1.5
                    overflow-y-auto overflow-x-hidden
                    scrollbar-none
                    overscroll-y-contain
                    mt-1.5 2xl:mt-2
                  "
                >
                  {dayEvents.map((event) => (
                    <button
                      type="button"
                      key={event.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        onEventClick?.(event);
                      }}
                      title={event.titulo}
                      className="
                        block w-full min-w-0
                        text-left

                        bg-cyan-50/80
                        hover:bg-cyan-100/90

                        border border-cyan-200/60
                        text-cyan-950

                        rounded-md 2xl:rounded-lg

                        px-1.5 py-1
                        2xl:p-1.5

                        text-[10px] 2xl:text-[11px]
                        leading-tight

                        transition-all
                        cursor-pointer shadow-2xs
                      "
                    >
                      {/* TÍTULO DEL EVENTO */}
                      <p className="font-semibold truncate">{event.titulo}</p>

                      {/* AULA */}
                      {event.classroom_nombre && (
                        <p
                          className="
                            text-[9px] 2xl:text-[10px]
                            text-cyan-700/80
                            flex items-center gap-1
                            mt-0.5 min-w-0
                          "
                        >
                          <BookOpen size={10} className="shrink-0" />

                          <span className="truncate">
                            {event.classroom_nombre}
                          </span>
                        </p>
                      )}

                      {/* HORARIO */}
                      {event.hora && (
                        <p
                          className="
                            text-[9px] 2xl:text-[10px]
                            text-cyan-600 font-medium
                            flex items-center gap-1
                            mt-0.5
                          "
                        >
                          <Clock size={10} className="shrink-0" />

                          <span className="truncate">{event.hora}</span>
                        </p>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* AGENDA: MOBILE Y PC PEQUEÑAS */}
        <div
          className="
            xl:hidden
            mt-3 sm:mt-4
            pt-3 sm:pt-4
            border-t border-slate-100
          "
        >
          {/* ENCABEZADO DE LA AGENDA */}
          <div className="flex items-center justify-between gap-2 mb-2.5 sm:mb-3">
            <h3
              className="
                min-w-0
                text-[10px] sm:text-xs
                font-bold text-slate-500
                uppercase tracking-wider
                flex items-center gap-1.5
              "
            >
              <CalendarIcon size={14} className="text-cyan-600 shrink-0" />

              <span className="capitalize truncate">
                {selectedDateFormatted}
              </span>
            </h3>

            <span
              className="
                text-[10px] sm:text-[11px]
                font-medium text-slate-500
                bg-slate-100
                px-2 py-0.5
                rounded-full
                whitespace-nowrap shrink-0
              "
            >
              {selectedDayEvents.length}{" "}
              {selectedDayEvents.length === 1 ? "evento" : "eventos"}
            </span>
          </div>

          {/* SIN EVENTOS */}
          {selectedDayEvents.length === 0 ? (
            <div
              className="
                bg-slate-50/60
                rounded-xl
                p-4 sm:p-5
                text-center
                border border-dashed border-slate-200
              "
            >
              <Sparkles size={18} className="mx-auto text-slate-300 mb-1" />

              <p className="text-[11px] sm:text-xs text-slate-500 font-medium">
                No hay actividades programadas para este día
              </p>
            </div>
          ) : (
            /* TARJETAS DE EVENTOS */
            <div
              className="
                grid grid-cols-1
                md:grid-cols-2
                lg:grid-cols-3
                gap-2 sm:gap-2.5
              "
            >
              {selectedDayEvents.map((event) => (
                <button
                  type="button"
                  key={event.id}
                  onClick={() => onEventClick?.(event)}
                  className="
                    w-full min-w-0
                    text-left
                    bg-white
                    hover:bg-cyan-50/40
                    active:bg-cyan-50/50

                    border border-slate-200/80
                    hover:border-cyan-200

                    rounded-xl
                    p-2.5 sm:p-3

                    shadow-2xs
                    transition-all

                    flex items-start gap-2.5
                    cursor-pointer
                  "
                >
                  {/* ICONO DEL EVENTO */}
                  <div
                    className="
                      w-7 h-7
                      sm:w-8 sm:h-8
                      rounded-lg
                      bg-cyan-50
                      text-cyan-600
                      flex items-center justify-center
                      shrink-0
                    "
                  >
                    <CalendarIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>

                  <div className="space-y-1 min-w-0 flex-1">
                    {/* TÍTULO */}
                    <p
                      className="
                        font-bold
                        text-xs sm:text-sm
                        text-slate-800
                        leading-snug
                        break-words
                      "
                    >
                      {event.titulo}
                    </p>

                    {/* INFORMACIÓN DEL EVENTO */}
                    <div
                      className="
                        flex items-center flex-wrap
                        gap-1.5 sm:gap-2
                        text-[10px] sm:text-xs
                        text-slate-500
                        pt-0.5
                      "
                    >
                      {event.hora && (
                        <span
                          className="
                            inline-flex items-center gap-1
                            text-cyan-700 font-semibold
                            bg-cyan-50
                            px-1.5 py-0.5
                            rounded-md
                          "
                        >
                          <Clock size={11} className="shrink-0" />

                          {event.hora}
                        </span>
                      )}

                      {event.classroom_nombre && (
                        <span className="flex items-center gap-1 text-slate-600 min-w-0">
                          <BookOpen
                            size={11}
                            className="text-slate-400 shrink-0"
                          />

                          <span className="truncate">
                            {event.classroom_nombre}
                          </span>
                        </span>
                      )}
                    </div>
                  </div>

                  <ChevronRight
                    size={14}
                    className="text-slate-300 shrink-0 mt-1"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
