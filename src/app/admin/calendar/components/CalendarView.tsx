"use client";

import { useState } from "react";

import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  X,
  Clock3,
  School,
  Trash2,
  Pencil,
  Save,
} from "lucide-react";

import { CalendarEvent } from "../types";

type Props = {
  events: CalendarEvent[];
  onEventDeleted?: (eventId: string) => void;
};

export default function CalendarView({ events, onEventDeleted }: Props) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [deletingEventId, setDeletingEventId] = useState<string | null>(null);

  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [savingEvent, setSavingEvent] = useState(false);

  const [editForm, setEditForm] = useState({
    titulo: "",
    descripcion: "",
    fecha: "",
    hora: "",
    horas_indefinidas: false,
  });

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  const monthName = currentDate.toLocaleDateString("es-AR", {
    month: "long",
    year: "numeric",
  });

  const today = new Date();

  const isToday = (day: number) => {
    return (
      day === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    );
  };

  const previousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
    setSelectedDay(null);
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
    setSelectedDay(null);
  };

  const getEventsByDay = (day: number) => {
    return events.filter((event) => {
      if (!event.fecha) return false;

      const fecha = String(event.fecha).split("T")[0];

      const [eventYear, eventMonth, eventDay] = fecha.split("-").map(Number);

      return eventDay === day && eventMonth === month + 1 && eventYear === year;
    });
  };

  const selectedEvents =
    selectedDay !== null ? getEventsByDay(selectedDay) : [];

  const days: (number | null)[] = [];

  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }

  for (let i = 1; i <= totalDays; i++) {
    days.push(i);
  }

  // ELIMINAR EVENTO
  const handleDeleteEvent = async (eventId: string) => {
    const confirmed = window.confirm(
      "¿Estás seguro de que querés eliminar esta fecha importante?",
    );

    if (!confirmed) return;

    try {
      setDeletingEventId(eventId);

      const res = await fetch(`/api/admin/calendar/${eventId}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        alert(data.message || "No se pudo eliminar la fecha importante.");
        return;
      }

      onEventDeleted?.(eventId);
      window.location.reload();
    } catch (error) {
      console.error("Error eliminando fecha importante:", error);

      alert("Error eliminando la fecha importante.");
    } finally {
      setDeletingEventId(null);
    }
  };

  // ABRIR EDICIÓN
  const handleStartEdit = (event: CalendarEvent) => {
    setEditingEventId(event.id);

    setEditForm({
      titulo: event.titulo || "",
      descripcion: event.descripcion || "",
      fecha: event.fecha ? String(event.fecha).split("T")[0] : "",
      hora: event.hora || "",
      horas_indefinidas: Boolean(event.horas_indefinidas),
    });
  };

  // CANCELAR EDICIÓN
  const handleCancelEdit = () => {
    setEditingEventId(null);
  };

  // GUARDAR CAMBIOS
  const handleSaveEdit = async (eventId: string) => {
    if (!editForm.titulo.trim()) {
      alert("El título es obligatorio.");
      return;
    }

    if (!editForm.fecha) {
      alert("Debés seleccionar una fecha.");
      return;
    }

    if (!editForm.horas_indefinidas && !editForm.hora) {
      alert("Debés seleccionar una hora.");
      return;
    }

    try {
      setSavingEvent(true);

      const res = await fetch(`/api/admin/calendar/${eventId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          titulo: editForm.titulo.trim(),
          descripcion: editForm.descripcion.trim(),
          fecha: editForm.fecha,
          hora: editForm.horas_indefinidas ? null : editForm.hora,
          horas_indefinidas: editForm.horas_indefinidas,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        alert(data.message || "No se pudo actualizar el evento.");
        return;
      }

      alert("Evento actualizado correctamente.");
      window.location.reload();
    } catch (error) {
      console.error("Error actualizando evento:", error);
      alert("Error al actualizar el evento.");
    } finally {
      setSavingEvent(false);
    }
  };

  return (
    <section
      className="
        relative min-w-0
        rounded-2xl xl:rounded-[28px] 2xl:rounded-[32px]
        border border-slate-200
        bg-white shadow-sm
        p-3 sm:p-4 lg:p-5 2xl:p-6
      "
    >
      {/* HEADER */}
      <div className="flex items-center justify-between gap-2 mb-3 lg:mb-4 2xl:mb-6">
        <button
          type="button"
          onClick={previousMonth}
          aria-label="Mes anterior"
          className="
            w-8 h-8
            lg:w-9 lg:h-9
            2xl:w-10 2xl:h-10
            rounded-lg xl:rounded-xl
            border border-slate-200
            flex items-center justify-center
            hover:bg-slate-100
            transition
            text-gray-700
            shrink-0
          "
        >
          <ChevronLeft className="w-4 h-4 xl:w-5 xl:h-5" />
        </button>

        <h2
          className="
            min-w-0
            text-base sm:text-lg xl:text-xl 2xl:text-2xl
            font-bold capitalize
            flex items-center justify-center
            gap-1.5 xl:gap-2
            text-gray-900 text-center
          "
        >
          <CalendarDays
            className="
              w-4 h-4
              sm:w-5 sm:h-5
              2xl:w-6 2xl:h-6
              text-blue-600 shrink-0
            "
          />

          <span>{monthName}</span>
        </h2>

        <button
          type="button"
          onClick={nextMonth}
          aria-label="Mes siguiente"
          className="
            w-8 h-8
            lg:w-9 lg:h-9
            2xl:w-10 2xl:h-10
            rounded-lg xl:rounded-xl
            border border-slate-200
            flex items-center justify-center
            hover:bg-slate-100
            transition
            text-gray-700
            shrink-0
          "
        >
          <ChevronRight className="w-4 h-4 xl:w-5 xl:h-5" />
        </button>
      </div>

      {/* DÍAS DE LA SEMANA */}
      <div
        className="
          grid grid-cols-7
          gap-1 sm:gap-1.5 2xl:gap-2
          mb-1.5 xl:mb-2
        "
      >
        {["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"].map((day) => (
          <div
            key={day}
            className="
                text-center font-semibold text-gray-500
                text-[10px] sm:text-xs 2xl:text-sm
                py-1
              "
          >
            {day}
          </div>
        ))}
      </div>

      {/* CALENDARIO */}
      <div className="grid grid-cols-7 gap-1 sm:gap-1.5 2xl:gap-2">
        {days.map((day, index) => {
          const dayEvents = day ? getEventsByDay(day) : [];
          const visibleEvents = dayEvents.slice(0, 2);

          const remainingEvents = Math.max(
            dayEvents.length - visibleEvents.length,
            0,
          );

          return (
            <button
              type="button"
              key={index}
              disabled={day === null}
              onClick={() => day && setSelectedDay(day)}
              aria-label={
                day
                  ? `${day} de ${monthName}, ${dayEvents.length} eventos`
                  : undefined
              }
              className={`
                min-w-0
                h-[48px]
                sm:h-[62px]
                lg:h-[76px]
                xl:h-[122px]
                2xl:h-[145px]

                border
                rounded-lg xl:rounded-xl
                p-1 sm:p-1.5 2xl:p-2

                transition-all
                overflow-hidden
                flex flex-col
                justify-between xl:justify-start
                text-left

                ${
                  day
                    ? "cursor-pointer hover:border-blue-300 hover:bg-blue-50/20"
                    : "cursor-default bg-slate-50/50"
                }

                ${
                  day && isToday(day)
                    ? "border-blue-500 ring-1 ring-blue-100 bg-blue-50/30"
                    : "border-gray-200"
                }

                ${dayEvents.length > 0 ? "hover:shadow-sm" : ""}
              `}
            >
              {day && (
                <>
                  {/* HEADER DEL DÍA */}
                  <div className="flex items-center justify-between w-full gap-0.5">
                    <div
                      className={`
                        w-5 h-5
                        sm:w-6 sm:h-6
                        xl:w-7 xl:h-7
                        2xl:w-8 2xl:h-8

                        text-[10px] sm:text-xs
                        xl:text-sm 2xl:text-base

                        rounded-full
                        flex items-center justify-center
                        font-semibold shrink-0
                        transition-all

                        ${
                          isToday(day)
                            ? "bg-blue-600 text-white shadow-sm"
                            : "text-gray-700"
                        }
                      `}
                    >
                      {day}
                    </div>

                    {/* CONTADOR DE EVENTOS */}
                    {dayEvents.length > 0 && (
                      <span
                        className="
                          hidden lg:inline-flex
                          items-center justify-center
                          text-[9px] 2xl:text-[10px]
                          font-semibold text-slate-500
                          px-1.5 py-0.5
                          rounded-md bg-slate-100
                          shrink-0
                        "
                      >
                        {dayEvents.length}
                      </span>
                    )}
                  </div>

                  {/* VISTA COMPACTA: MOBILE Y PC PEQUEÑAS */}
                  {dayEvents.length > 0 && (
                    <div
                      className="
                        flex xl:hidden
                        items-center justify-center
                        gap-0.5 sm:gap-1
                        mt-auto pb-1
                      "
                    >
                      {dayEvents.slice(0, 3).map((_, i) => (
                        <span
                          key={i}
                          className="
                            w-1 h-1
                            sm:w-1.5 sm:h-1.5
                            rounded-full
                            bg-blue-600 shrink-0
                          "
                        />
                      ))}

                      {dayEvents.length > 3 && (
                        <span className="text-[9px] font-bold text-blue-600 leading-none">
                          +
                        </span>
                      )}
                    </div>
                  )}

                  {/* VISTA DESKTOP GRANDE */}
                  <div className="hidden xl:block mt-1.5 2xl:mt-2 space-y-1 w-full min-w-0">
                    {visibleEvents.map((event) => (
                      <div
                        key={event.id}
                        className="
                          w-full min-w-0
                          text-left
                          bg-blue-50 hover:bg-blue-100
                          border border-blue-100
                          text-blue-700
                          rounded-md 2xl:rounded-lg
                          px-1.5 py-0.5
                          2xl:px-2 2xl:py-1
                          transition overflow-hidden
                        "
                      >
                        <div className="flex items-center gap-1 min-w-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />

                          <p className="min-w-0 font-semibold text-[10px] 2xl:text-[11px] truncate">
                            {event.titulo}
                          </p>
                        </div>

                        <p className="text-[9px] 2xl:text-[10px] text-blue-500 truncate">
                          {event.horas_indefinidas
                            ? "Horario indefinido"
                            : event.hora}

                          {event.classroom_name
                            ? ` · ${event.classroom_name}`
                            : ""}
                        </p>
                      </div>
                    ))}

                    {/* MÁS EVENTOS */}
                    {remainingEvents > 0 && (
                      <div
                        className="
                          w-full
                          text-left
                          px-1
                          text-[10px] 2xl:text-[11px]
                          font-semibold text-blue-600
                          truncate
                        "
                      >
                        +{remainingEvents}{" "}
                        {remainingEvents === 1 ? "evento" : "eventos"}
                      </div>
                    )}
                  </div>
                </>
              )}
            </button>
          );
        })}
      </div>

      {/* MODAL DEL DÍA */}
      {selectedDay !== null && (
        <div
          className="
            fixed inset-0 z-[100]
            bg-black/40 backdrop-blur-sm
            flex items-center justify-center
            p-3 sm:p-4
          "
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedDay(null);
              setEditingEventId(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Eventos del día"
            className="
              w-full
              max-w-md xl:max-w-lg
              max-h-[90dvh] xl:max-h-[85dvh]
              bg-white
              rounded-2xl xl:rounded-[28px]
              shadow-2xl
              overflow-hidden
              flex flex-col
            "
          >
            {/* MODAL HEADER */}
            <div
              className="
                px-4 py-3
                xl:px-5 xl:py-4
                2xl:px-6 2xl:py-5
                border-b border-slate-100
                flex items-center justify-between
                gap-3 shrink-0
              "
            >
              <div className="min-w-0">
                <p className="text-[11px] xl:text-xs 2xl:text-sm text-blue-600 font-semibold">
                  Eventos del día
                </p>

                <h3 className="text-lg xl:text-xl 2xl:text-2xl font-bold text-slate-900 mt-0.5 capitalize">
                  {selectedDay} de{" "}
                  {currentDate.toLocaleDateString("es-AR", {
                    month: "long",
                  })}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedDay(null);
                  setEditingEventId(null);
                }}
                aria-label="Cerrar modal"
                className="
                  w-8 h-8
                  xl:w-9 xl:h-9
                  2xl:w-10 2xl:h-10
                  rounded-lg xl:rounded-xl
                  hover:bg-slate-100
                  flex items-center justify-center
                  text-slate-500
                  transition shrink-0
                "
              >
                <X className="w-4 h-4 xl:w-5 xl:h-5" />
              </button>
            </div>

            {/* EVENTOS */}
            <div
              className="
                flex-1 min-h-0 min-w-0
                overflow-y-auto overflow-x-hidden
                overscroll-y-contain
                p-3 sm:p-4 2xl:p-6
                space-y-2.5 xl:space-y-3
              "
            >
              {selectedEvents.map((event) => {
                const isEditing = editingEventId === event.id;

                return (
                  <div
                    key={event.id}
                    className="
                      rounded-xl xl:rounded-2xl
                      border border-slate-200
                      p-3 xl:p-4
                      hover:border-blue-200
                      hover:bg-blue-50/30
                      transition
                    "
                  >
                    <div className="flex items-start gap-2 xl:gap-3">
                      <div
                        className="
                          w-1.5 xl:w-2
                          min-h-[40px] xl:min-h-[48px]
                          rounded-full bg-blue-500
                          shrink-0
                        "
                      />

                      <div className="min-w-0 flex-1">
                        {isEditing ? (
                          /* FORMULARIO DE EDICIÓN */
                          <div className="space-y-2.5 xl:space-y-3">
                            {/* TÍTULO */}
                            <div>
                              <label className="block text-[11px] xl:text-xs font-semibold text-slate-600 mb-1">
                                Título
                              </label>

                              <input
                                type="text"
                                value={editForm.titulo}
                                onChange={(e) =>
                                  setEditForm({
                                    ...editForm,
                                    titulo: e.target.value,
                                  })
                                }
                                className="
                                  w-full min-w-0 text-black
                                  rounded-lg xl:rounded-xl
                                  border border-slate-200
                                  px-2.5 py-1.5 xl:px-3 xl:py-2
                                  text-xs xl:text-sm
                                  outline-none focus:border-blue-500
                                "
                              />
                            </div>

                            {/* DESCRIPCIÓN */}
                            <div>
                              <label className="block text-[11px] xl:text-xs font-semibold text-slate-600 mb-1">
                                Descripción
                              </label>

                              <textarea
                                rows={3}
                                value={editForm.descripcion}
                                onChange={(e) =>
                                  setEditForm({
                                    ...editForm,
                                    descripcion: e.target.value,
                                  })
                                }
                                placeholder="Descripción del evento..."
                                className="
                                  w-full min-w-0 text-black
                                  rounded-lg xl:rounded-xl
                                  border border-slate-200
                                  px-2.5 py-1.5 xl:px-3 xl:py-2
                                  text-xs xl:text-sm
                                  outline-none focus:border-blue-500
                                  resize-y
                                "
                              />
                            </div>

                            {/* FECHA Y HORA */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 xl:gap-3">
                              <div className="min-w-0">
                                <label className="block text-[11px] xl:text-xs font-semibold text-slate-600 mb-1">
                                  Fecha
                                </label>

                                <input
                                  type="date"
                                  value={editForm.fecha}
                                  onChange={(e) =>
                                    setEditForm({
                                      ...editForm,
                                      fecha: e.target.value,
                                    })
                                  }
                                  className="
                                    w-full min-w-0 text-black
                                    rounded-lg xl:rounded-xl
                                    border border-slate-200
                                    px-2.5 py-1.5 xl:px-3 xl:py-2
                                    text-xs xl:text-sm
                                    outline-none focus:border-blue-500
                                  "
                                />
                              </div>

                              <div className="min-w-0">
                                <label className="block text-[11px] xl:text-xs font-semibold text-slate-600 mb-1">
                                  Hora
                                </label>

                                <input
                                  type="time"
                                  value={editForm.hora}
                                  disabled={editForm.horas_indefinidas}
                                  onChange={(e) =>
                                    setEditForm({
                                      ...editForm,
                                      hora: e.target.value,
                                    })
                                  }
                                  className="
                                    w-full min-w-0 text-black
                                    rounded-lg xl:rounded-xl
                                    border border-slate-200
                                    px-2.5 py-1.5 xl:px-3 xl:py-2
                                    text-xs xl:text-sm
                                    outline-none focus:border-blue-500
                                    disabled:bg-slate-100
                                    disabled:text-slate-400
                                  "
                                />
                              </div>
                            </div>

                            {/* HORAS INDEFINIDAS */}
                            <label className="flex items-center gap-2 text-xs xl:text-sm text-slate-600 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={editForm.horas_indefinidas}
                                onChange={(e) =>
                                  setEditForm({
                                    ...editForm,
                                    horas_indefinidas: e.target.checked,
                                    hora: e.target.checked ? "" : editForm.hora,
                                  })
                                }
                                className="w-3.5 h-3.5 xl:w-4 xl:h-4 rounded accent-blue-600"
                              />
                              Horas indefinidas
                            </label>

                            {/* ACCIONES DE EDICIÓN */}
                            <div className="flex flex-wrap gap-2 pt-1.5 xl:pt-2">
                              <button
                                type="button"
                                onClick={handleCancelEdit}
                                disabled={savingEvent}
                                className="
                                  flex-1
                                  rounded-lg xl:rounded-xl
                                  border border-slate-200
                                  px-3 py-2 xl:px-4 xl:py-2.5
                                  text-xs xl:text-sm
                                  font-semibold text-slate-600
                                  hover:bg-slate-100
                                  transition disabled:opacity-50
                                "
                              >
                                Cancelar
                              </button>

                              <button
                                type="button"
                                onClick={() => handleSaveEdit(event.id)}
                                disabled={savingEvent}
                                className="
                                  flex-1
                                  inline-flex items-center justify-center
                                  gap-1.5
                                  rounded-lg xl:rounded-xl
                                  bg-blue-600
                                  px-3 py-2 xl:px-4 xl:py-2.5
                                  text-xs xl:text-sm
                                  font-semibold text-white
                                  hover:bg-blue-700
                                  transition disabled:opacity-50
                                  whitespace-nowrap
                                "
                              >
                                <Save className="w-3.5 h-3.5 xl:w-4 xl:h-4 shrink-0" />

                                {savingEvent
                                  ? "Guardando..."
                                  : "Guardar cambios"}
                              </button>
                            </div>
                          </div>
                        ) : (
                          /* VISTA NORMAL DEL EVENTO */
                          <>
                            <h4 className="font-bold text-slate-900 text-sm 2xl:text-base break-words">
                              {event.titulo}
                            </h4>

                            {event.descripcion && (
                              <p className="mt-1 text-xs xl:text-sm text-slate-500 whitespace-pre-wrap break-words">
                                {event.descripcion}
                              </p>
                            )}

                            <div className="flex flex-wrap gap-2 xl:gap-3 mt-2 text-[11px] xl:text-xs 2xl:text-sm text-slate-500">
                              <span className="flex items-center gap-1.5">
                                <Clock3 className="w-3.5 h-3.5 shrink-0" />

                                {event.horas_indefinidas
                                  ? "Horario indefinido"
                                  : event.hora || "Sin hora"}
                              </span>

                              {event.classroom_name && (
                                <span className="flex items-center gap-1.5">
                                  <School className="w-3.5 h-3.5 shrink-0" />

                                  {event.classroom_name}
                                </span>
                              )}
                            </div>

                            {/* BOTONES */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3 xl:mt-4">
                              <button
                                type="button"
                                onClick={() => handleStartEdit(event)}
                                className="
                                  min-w-0
                                  inline-flex items-center justify-center
                                  gap-1.5
                                  rounded-lg xl:rounded-xl
                                  border border-blue-200
                                  bg-blue-50
                                  px-2.5 py-2
                                  xl:px-3 xl:py-2.5
                                  text-xs xl:text-sm
                                  font-semibold text-blue-600
                                  transition
                                  hover:bg-blue-100
                                  hover:border-blue-300
                                "
                              >
                                <Pencil className="w-3.5 h-3.5 xl:w-4 xl:h-4 shrink-0" />
                                Editar evento
                              </button>

                              <button
                                type="button"
                                onClick={() => handleDeleteEvent(event.id)}
                                disabled={deletingEventId === event.id}
                                className="
                                  min-w-0
                                  inline-flex items-center justify-center
                                  gap-1.5
                                  rounded-lg xl:rounded-xl
                                  border border-red-200
                                  bg-red-50
                                  px-2.5 py-2
                                  xl:px-3 xl:py-2.5
                                  text-xs xl:text-sm
                                  font-semibold text-red-600
                                  transition
                                  hover:bg-red-100
                                  hover:border-red-300
                                  disabled:opacity-50
                                  disabled:cursor-not-allowed
                                "
                              >
                                <Trash2 className="w-3.5 h-3.5 xl:w-4 xl:h-4 shrink-0" />

                                {deletingEventId === event.id
                                  ? "Eliminando..."
                                  : "Eliminar fecha"}
                              </button>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {selectedEvents.length === 0 && (
                <div className="flex flex-col items-center justify-center py-6 xl:py-8 gap-2">
                  <CalendarDays className="w-7 h-7 text-slate-300" />

                  <p className="text-center text-slate-500 text-xs xl:text-sm">
                    No hay eventos para este día.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
