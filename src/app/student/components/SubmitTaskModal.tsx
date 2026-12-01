"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import SubmitTaskForm from "./SubmitTaskForm";

type Props = {
  open: boolean;
  onClose: () => void;
  classroomId: string;
  taskId: string;
};

export default function SubmitTaskModal({
  open,
  onClose,
  classroomId,
  taskId,
}: Props) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Bloquear el scroll del fondo
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  // Cerrar con Escape
  useEffect(() => {
    if (!open) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!mounted || !open) return null;

  return createPortal(
    <div
      className="
        fixed inset-0 z-[9999]
        flex items-center justify-center
        bg-slate-900/60
        backdrop-blur-sm
        p-2 sm:p-4
      "
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="submit-task-title"
        className="
          flex flex-col
          w-full max-w-4xl
          max-h-[calc(100dvh-1rem)]
          sm:max-h-[90dvh]
          min-h-0 min-w-0
          overflow-hidden
          rounded-2xl
          border border-slate-100
          bg-white
          shadow-2xl
        "
      >
        {/* Encabezado */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-100 bg-white px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <h2
              id="submit-task-title"
              className="text-base font-bold text-slate-800 sm:text-lg"
            >
              Entregar tarea
            </h2>

            <p className="mt-0.5 text-[11px] text-slate-500 sm:text-xs">
              Adjuntá tu respuesta o archivo correspondiente
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="
              flex h-8 w-8 shrink-0 items-center justify-center
              rounded-lg
              text-slate-400
              transition-colors
              hover:bg-slate-100
              hover:text-slate-700
            "
            aria-label="Cerrar ventana"
          >
            <X size={19} />
          </button>
        </div>

        {/* Contenido con scroll de respaldo */}
        <div
          className="
            min-h-0 min-w-0 flex-1
            overflow-y-auto overflow-x-hidden
            overscroll-y-contain
            p-3 sm:p-4
          "
        >
          <SubmitTaskForm
            classroomId={classroomId}
            taskId={taskId}
            onSuccess={onClose}
          />
        </div>
      </div>
    </div>,
    document.body,
  );
}
