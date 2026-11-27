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
    <section className="relative border rounded-2xl sm:rounded-[32px] p-4 sm:p-6 bg-white shadow-sm">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-4 sm:mb-8">
        <button
          onClick={previousMonth}
          className="
            w-9
            h-9
            sm:w-10
            sm:h-10
            rounded-xl
            border
            border-slate-200
            flex
            items-center
            justify-center
            hover:bg-slate-100
            transition
            text-gray-700
            shrink-0
          "
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <h2
          className="
            text-lg
            sm:text-2xl
            font-bold
            capitalize
            flex
            items-center
            gap-1.5
            sm:gap-2
            text-gray-900
            text-center
          "
        >
          <CalendarDays className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 shrink-0" />
          <span>{monthName}</span>
        </h2>

        <button
          onClick={nextMonth}
          className="
            w-9
            h-9
            sm:w-10
            sm:h-10
            rounded-xl
            border
            border-slate-200
            flex
            items-center
            justify-center
            hover:bg-slate-100
            transition
            text-gray-700
            shrink-0
          "
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* DÍAS DE LA SEMANA */}
      <div
        className="
          grid
          grid-cols-7
          gap-1
          sm:gap-2
          mb-2
          sm:mb-3
        "
      >
        {["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"].map((day) => (
          <div
            key={day}
            className="
              text-center
              font-semibold
              text-gray-500
              text-xs
              sm:text-sm
              py-1
            "
          >
            {day}
          </div>
        ))}
      </div>

      {/* CALENDARIO */}
      <div
        className="
          grid
          grid-cols-7
          gap-1
          sm:gap-2
        "
      >
        {days.map((day, index) => {
          const dayEvents = day ? getEventsByDay(day) : [];
          const visibleEvents = dayEvents.slice(0, 2);
          const remainingEvents = Math.max(
            dayEvents.length - visibleEvents.length,
            0,
          );

          return (
            <div
              key={index}
              onClick={() => day && setSelectedDay(day)}
              className={`
                min-h-[60px]
                sm:h-28
                md:h-[155px]
                border
                rounded-xl
                p-1
                sm:p-2
                transition-all
                bg-white
                overflow-hidden
                flex
                flex-col
                justify-between
                sm:justify-start
                ${day ? "cursor-pointer" : "bg-slate-50/50"}

                ${
                  day && isToday(day)
                    ? "border-blue-500 ring-2 ring-blue-100 bg-blue-50/30"
                    : "border-gray-200"
                }

                ${
                  dayEvents.length > 0
                    ? "hover:border-blue-300 hover:shadow-sm"
                    : ""
                }
              `}
            >
              {day && (
                <>
                  {/* HEADER DEL DÍA */}
                  <div className="flex justify-between items-center sm:items-start w-full">
                    <div className="flex sm:flex-col items-center">
                      <div
                        className={`
                          w-6
                          h-6
                          sm:w-8
                          sm:h-8
                          text-xs
                          sm:text-base
                          rounded-full
                          flex
                          items-center
                          justify-center
                          font-semibold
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

                      {isToday(day) && (
                        <div className="hidden sm:block w-2 h-2 rounded-full bg-blue-600 mt-1" />
                      )}
                    </div>

                    {/* Contador badge (solo desktop) */}
                    {dayEvents.length > 0 && (
                      <span
                        className="
                          hidden
                          sm:inline-block
                          text-[10px]
                          font-semibold
                          text-slate-500
                          px-1.5
                          py-0.5
                          rounded-md
                          bg-slate-100
                        "
                      >
                        {dayEvents.length}
                      </span>
                    )}
                  </div>

                  {/* VISTA MOBILE: Puntos Indicadores */}
                  {dayEvents.length > 0 && (
                    <div className="flex sm:hidden items-center justify-center gap-1 mt-auto pb-1">
                      {dayEvents.slice(0, 3).map((_, i) => (
                        <span
                          key={i}
                          className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0"
                        />
                      ))}
                      {dayEvents.length > 3 && (
                        <span className="text-[9px] font-bold text-blue-600 leading-none">
                          +
                        </span>
                      )}
                    </div>
                  )}

                  {/* VISTA DESKTOP: Eventos desplegados */}
                  <div className="hidden sm:block mt-2 space-y-1.5 w-full">
                    {visibleEvents.map((event) => (
                      <div
                        key={event.id}
                        className="
                          w-full
                          text-left
                          bg-blue-50
                          hover:bg-blue-100
                          border
                          border-blue-100
                          text-blue-700
                          rounded-lg
                          px-2
                          py-1.5
                          transition
                          overflow-hidden
                        "
                      >
                        <div className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                          <p className="font-semibold text-[11px] truncate">
                            {event.titulo}
                          </p>
                        </div>

                        <p className="text-[10px] text-blue-500 mt-0.5 truncate">
                          {event.horas_indefinidas
                            ? "Horario indefinido"
                            : event.hora}
                          {event.classroom_name
                            ? ` · ${event.classroom_name}`
                            : ""}
                        </p>
                      </div>
                    ))}

                    {/* MÁS EVENTOS (Desktop) */}
                    {remainingEvents > 0 && (
                      <div
                        className="
                          w-full
                          text-left
                          px-2
                          py-0.5
                          text-[11px]
                          font-semibold
                          text-blue-600
                          hover:text-blue-800
                          transition
                        "
                      >
                        +{remainingEvents}{" "}
                        {remainingEvents === 1 ? "evento" : "eventos"}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* MODAL DEL DÍA */}
      {selectedDay !== null && (
        <div
          className="
            fixed
            inset-0
            z-[100]
            bg-black/40
            backdrop-blur-sm
            flex
            items-center
            justify-center
            p-3
            sm:p-4
          "
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedDay(null);
              setEditingEventId(null);
            }
          }}
        >
          <div
            className="
              w-full
              max-w-lg
              max-h-[85vh]
              bg-white
              rounded-2xl
              sm:rounded-[28px]
              shadow-2xl
              overflow-hidden
              flex
              flex-col
            "
          >
            {/* MODAL HEADER */}
            <div
              className="
                px-5
                sm:px-6
                py-4
                sm:py-5
                border-b
                border-slate-100
                flex
                items-center
                justify-between
                shrink-0
              "
            >
              <div>
                <p className="text-xs sm:text-sm text-blue-600 font-semibold">
                  Eventos del día
                </p>

                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5 capitalize">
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
                  w-9
                  h-9
                  sm:w-10
                  sm:h-10
                  rounded-xl
                  hover:bg-slate-100
                  flex
                  items-center
                  justify-center
                  text-slate-500
                  transition
                  shrink-0
                "
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* EVENTOS */}
            <div className="p-4 sm:p-6 overflow-y-auto space-y-3 flex-1">
              {selectedEvents.map((event) => {
                const isEditing = editingEventId === event.id;

                return (
                  <div
                    key={event.id}
                    className="
                      rounded-2xl
                      border
                      border-slate-200
                      p-4
                      hover:border-blue-200
                      hover:bg-blue-50/30
                      transition
                    "
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className="
                          w-2
                          min-h-[48px]
                          rounded-full
                          bg-blue-500
                          shrink-0
                        "
                      />

                      <div className="min-w-0 flex-1">
                        {isEditing ? (
                          /* FORMULARIO DE EDICIÓN */
                          <div className="space-y-3">
                            <div>
                              <label className="block text-xs font-semibold text-slate-600 mb-1">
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
                                className="w-full text-black rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
                              />
                            </div>

                            <div>
                              <label className="block text-xs font-semibold text-slate-600 mb-1">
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
                                className="w-full text-black rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500 resize-y"
                              />
                            </div>

                            <div>
                              <label className="block text-xs font-semibold text-slate-600 mb-1">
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
                                className="w-full text-black rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
                              />
                            </div>

                            <div>
                              <label className="block text-xs font-semibold text-slate-600 mb-1">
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
                                className="w-full text-black rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500 disabled:bg-slate-100 disabled:text-slate-400"
                              />
                            </div>

                            <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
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
                                className="w-4 h-4 rounded"
                              />
                              Horas indefinidas
                            </label>

                            <div className="flex flex-wrap gap-2 pt-2">
                              <button
                                type="button"
                                onClick={handleCancelEdit}
                                disabled={savingEvent}
                                className="
                                  flex-1
                                  rounded-xl
                                  border
                                  border-slate-200
                                  px-4
                                  py-2.5
                                  text-sm
                                  font-semibold
                                  text-slate-600
                                  hover:bg-slate-100
                                  transition
                                  disabled:opacity-50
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
                                  inline-flex
                                  items-center
                                  justify-center
                                  gap-2
                                  rounded-xl
                                  bg-blue-600
                                  px-4
                                  py-2.5
                                  text-sm
                                  font-semibold
                                  text-white
                                  hover:bg-blue-700
                                  transition
                                  disabled:opacity-50
                                "
                              >
                                <Save className="w-4 h-4" />
                                {savingEvent
                                  ? "Guardando..."
                                  : "Guardar cambios"}
                              </button>
                            </div>
                          </div>
                        ) : (
                          /* VISTA NORMAL DEL EVENTO */
                          <>
                            <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                              {event.titulo}
                            </h4>

                            {event.descripcion && (
                              <p className="mt-1 text-sm text-slate-500 whitespace-pre-wrap">
                                {event.descripcion}
                              </p>
                            )}

                            <div className="flex flex-wrap gap-2 sm:gap-3 mt-2 text-xs sm:text-sm text-slate-500">
                              <span className="flex items-center gap-1.5">
                                <Clock3 className="w-3.5 h-3.5" />
                                {event.horas_indefinidas
                                  ? "Horario indefinido"
                                  : event.hora || "Sin hora"}
                              </span>

                              {event.classroom_name && (
                                <span className="flex items-center gap-1.5">
                                  <School className="w-3.5 h-3.5" />
                                  {event.classroom_name}
                                </span>
                              )}
                            </div>

                            {/* BOTONES */}
                            <div className="flex flex-wrap gap-2 mt-4">
                              <button
                                type="button"
                                onClick={() => handleStartEdit(event)}
                                className="
                                  w-full
                                  sm:w-auto
                                  inline-flex
                                  items-center
                                  justify-center
                                  gap-2
                                  rounded-xl
                                  border
                                  border-blue-200
                                  bg-blue-50
                                  px-4
                                  py-2.5
                                  text-sm
                                  font-semibold
                                  text-blue-600
                                  transition
                                  hover:bg-blue-100
                                  hover:border-blue-300
                                "
                              >
                                <Pencil className="w-4 h-4" />
                                Editar evento
                              </button>

                              <button
                                type="button"
                                onClick={() => handleDeleteEvent(event.id)}
                                disabled={deletingEventId === event.id}
                                className="
                                  w-full
                                  sm:w-auto
                                  inline-flex
                                  items-center
                                  justify-center
                                  gap-2
                                  rounded-xl
                                  border
                                  border-red-200
                                  bg-red-50
                                  px-4
                                  py-2.5
                                  text-sm
                                  font-semibold
                                  text-red-600
                                  transition
                                  hover:bg-red-100
                                  hover:border-red-300
                                  disabled:opacity-50
                                  disabled:cursor-not-allowed
                                "
                              >
                                <Trash2 className="w-4 h-4" />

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
                <p className="text-center text-slate-500 py-8 text-sm">
                  No hay eventos para este día.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
