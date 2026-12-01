"use client";

import { useState, useRef, useEffect } from "react";
import { SendHorizontal, Loader2 } from "lucide-react";

type Props = {
  questionId: string;
  onReplyCreated: () => void | Promise<void>;
};

export default function ReplyBox({ questionId, onReplyCreated }: Props) {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const submittingRef = useRef(false);

  // AJUSTAR AUTOMÁTICAMENTE LA ALTURA
  useEffect(() => {
    const textarea = textareaRef.current;

    if (!textarea) return;

    textarea.style.height = "auto";

    const maxHeight = Math.min(120, Math.max(44, window.innerHeight * 0.18));

    textarea.style.height = `${Math.min(
      Math.max(textarea.scrollHeight + 2, 44),
      maxHeight,
    )}px`;

    textarea.style.overflowY =
      textarea.scrollHeight + 2 > maxHeight ? "auto" : "hidden";
  }, [content]);

  async function handleSubmit() {
    if (!content.trim() || submittingRef.current) return;

    try {
      submittingRef.current = true;
      setLoading(true);

      const res = await fetch(`/api/student/questions/${questionId}/answers`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contenido: content,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message);
      }

      setContent("");

      await onReplyCreated();
    } catch (err) {
      console.error(err);
      alert("No se pudo enviar la respuesta.");
    } finally {
      submittingRef.current = false;
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void handleSubmit();
      }}
      className="w-full min-w-0"
    >
      {/* ETIQUETA */}
      <label
        htmlFor={`reply-${questionId}`}
        className="
          block mb-1.5
          text-xs font-semibold
          text-slate-600
        "
      >
        Escribir respuesta
      </label>

      {/* TEXTAREA Y BOTÓN */}
      <div className="flex items-end gap-2 min-w-0">
        <textarea
          id={`reply-${questionId}`}
          ref={textareaRef}
          rows={1}
          value={content}
          disabled={loading}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Escribí tu respuesta..."
          className="
            block flex-1
            w-full min-w-0
            min-h-[44px]
            max-h-[120px]
            resize-none

            rounded-xl
            border border-slate-200
            bg-slate-50/80

            px-3 py-2.5

            text-sm
            leading-5
            text-slate-700
            placeholder:text-slate-400

            outline-none
            focus:ring-2
            focus:ring-cyan-500/20
            focus:border-cyan-500
            focus:bg-white

            disabled:opacity-70
            transition-colors
          "
        />

        <button
          type="submit"
          disabled={loading || !content.trim()}
          aria-label={loading ? "Enviando..." : "Responder"}
          title="Responder"
          className="
            inline-flex items-center justify-center gap-2

            h-11 w-11
            sm:w-auto sm:px-4
            2xl:px-5

            rounded-xl

            bg-cyan-600
            hover:bg-cyan-700

            disabled:bg-slate-200
            disabled:text-slate-400
            disabled:cursor-not-allowed

            text-white
            text-xs 2xl:text-sm
            font-semibold

            shrink-0
            transition-colors
          "
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin shrink-0" />
          ) : (
            <SendHorizontal className="w-4 h-4 shrink-0" />
          )}

          <span className="hidden sm:inline">
            {loading ? "Enviando..." : "Responder"}
          </span>
        </button>
      </div>
    </form>
  );
}
