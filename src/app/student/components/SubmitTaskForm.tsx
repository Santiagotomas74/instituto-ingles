"use client";

import { useRef, useState } from "react";
import {
  Send,
  FileText,
  Paperclip,
  AlertCircle,
  Loader2,
  X,
} from "lucide-react";

type Props = {
  classroomId: string;
  taskId: string;
  onSuccess: () => void;
};

type UploadedFile = {
  url: string;
  name: string;
  size: number;
};

export default function SubmitTaskForm({
  classroomId,
  taskId,
  onSuccess,
}: Props) {
  const [texto, setTexto] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const isBusy = loading || uploading;

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const selectedFile = e.target.files?.[0];

    if (!selectedFile) return;

    setError(null);
    setFile(selectedFile);
  }

  function removeFile() {
    setFile(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  async function uploadFile(): Promise<UploadedFile | null> {
    if (!file) return null;

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "No se pudo subir el archivo.");
      }

      if (!data.url) {
        throw new Error("El servidor no devolvió la URL del archivo.");
      }

      return {
        url: data.url,
        name: file.name,
        size: file.size,
      };
    } finally {
      setUploading(false);
    }
  }

  async function submit() {
    if (isBusy) return;

    if (!texto.trim() && !file) {
      setError("Escribí una respuesta o adjuntá un archivo.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const uploadedFile = await uploadFile();

      const res = await fetch(`/api/student/tasks/${taskId}/submit`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          classroom_id: classroomId,
          comentario: texto.trim() || null,
          archivo_url: uploadedFile?.url ?? null,
          archivo_nombre: uploadedFile?.name ?? null,
          archivo_size: uploadedFile?.size ?? null,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || "No se pudo entregar la tarea.");
      }

      onSuccess();
      window.location.reload();
    } catch (err) {
      console.error(err);

      setError(
        err instanceof Error ? err.message : "Ocurrió un error inesperado.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="w-full min-w-0 space-y-3">
      {/* Error */}
      {error && (
        <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-rose-700">
          <AlertCircle size={17} className="mt-0.5 shrink-0" />
          <div className="min-w-0">
            <p className="text-xs font-semibold">
              No se pudo entregar la tarea
            </p>
            <p className="mt-0.5 text-xs break-words">{error}</p>
          </div>
        </div>
      )}

      {/* Contenido */}
      <div className="grid grid-cols-1 md:grid-cols-[1.7fr_1fr] gap-3">
        {/* Respuesta escrita */}
        <div className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white flex flex-col">
          <div className="flex items-center gap-2 border-b bg-slate-50 px-3 py-2">
            <FileText size={17} className="shrink-0 text-cyan-600" />
            <span className="text-xs font-semibold text-slate-700">
              Respuesta escrita
            </span>
          </div>

          <textarea
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            rows={5}
            placeholder="Escribí aquí tu respuesta..."
            disabled={isBusy}
            className="
              w-full
              h-[125px]
              md:h-[155px]
              resize-none
              outline-none
              px-3 py-3
              text-sm
              leading-5
              text-slate-700
              placeholder:text-slate-400
              disabled:bg-slate-50
              disabled:cursor-not-allowed
            "
          />

          <div className="flex items-center justify-between gap-2 border-t bg-slate-50 px-3 py-2">
            <span className="text-[11px] text-slate-500">
              {texto.length} caracteres
            </span>
            <span className="text-[10px] text-slate-400">
              Se guarda al enviar
            </span>
          </div>
        </div>

        {/* Adjuntar archivo */}
        <div className="min-w-0 flex flex-col rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-3">
          <div className="flex items-center gap-2">
            <Paperclip size={18} className="shrink-0 text-slate-400" />
            <h3 className="text-xs font-semibold text-slate-700">
              Adjuntar archivo
            </h3>
          </div>

          <p className="mt-2 text-[11px] leading-4 text-slate-500">
            PDF, Word, Excel, PowerPoint o imágenes.
          </p>

          <input
            ref={fileInputRef}
            type="file"
            onChange={handleFileChange}
            disabled={isBusy}
            className="hidden"
            accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.jpg,.jpeg,.png,.webp"
          />

          {!file ? (
            <div className="flex flex-1 flex-col items-center justify-center py-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white border border-slate-200 text-slate-400">
                <FileText size={19} />
              </div>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isBusy}
                className="
                  mt-3 w-full min-h-9
                  px-2 rounded-lg
                  bg-white border border-slate-300
                  hover:bg-slate-100
                  text-xs text-slate-700 font-medium
                  transition
                  disabled:opacity-50
                "
              >
                Seleccionar archivo
              </button>
            </div>
          ) : (
            <div className="mt-3 flex flex-1 items-center">
              <div className="flex w-full min-w-0 items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white p-2">
                <div className="flex min-w-0 items-center gap-2">
                  <FileText size={17} className="shrink-0 text-cyan-600" />

                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-slate-700">
                      {file.name}
                    </p>
                    <p className="text-[10px] text-slate-400">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={removeFile}
                  disabled={isBusy}
                  title="Quitar archivo"
                  aria-label="Quitar archivo"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Botones */}
      <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-1">
        <button
          type="button"
          onClick={onSuccess}
          disabled={isBusy}
          className="
            h-9 w-full sm:w-auto
            px-5 rounded-lg
            border border-red-300
            hover:bg-red-100
            text-xs font-medium text-red-500
            transition
            disabled:opacity-50
          "
        >
          Cancelar
        </button>

        <button
          type="button"
          onClick={submit}
          disabled={isBusy || (!texto.trim() && !file)}
          className="
            flex h-9 w-full sm:w-auto
            items-center justify-center gap-2
            px-5 rounded-lg
            bg-cyan-600 hover:bg-cyan-700
            disabled:opacity-50 disabled:cursor-not-allowed
            text-xs text-white font-semibold
            transition
          "
        >
          {isBusy ? (
            <>
              <Loader2 className="animate-spin" size={16} />
              <span>{uploading ? "Subiendo archivo..." : "Enviando..."}</span>
            </>
          ) : (
            <>
              <Send size={16} />
              <span>Entregar tarea</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
