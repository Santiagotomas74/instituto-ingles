"use client";

import { useEffect, useState, useCallback } from "react";
import { Plus, HelpCircle } from "lucide-react";
import { useSearchParams, useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";

import QuestionCard from "./QuestionCard";
import CreateQuestionModal from "./CreateQuestionModal";
import QuestionThread from "./QuestionThread";

type Props = {
  classroomId: string;
};

export type Question = {
  id: string;
  titulo: string;
  contenido: string;
  student_id: string;
  student_name: string;
  student_lastname: string;
  replies: number;
  created_at: string;
};

export default function Questions({ classroomId }: Props) {
  const { t } = useTranslation();

  const [loading, setLoading] = useState(true);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [openCreateModal, setOpenCreateModal] = useState(false);

  const searchParams = useSearchParams();
  const router = useRouter();

  const selectedQuestionId = searchParams.get("question");

  const loadQuestions = useCallback(async () => {
    try {
      setLoading(true);

      const res = await fetch(
        `/api/student/classroom/${classroomId}/questions`,
        {
          cache: "no-store",
        },
      );

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message);
      }

      setQuestions(data.questions ?? []);
    } catch (err) {
      console.error("Error al obtener las consultas:", err);
    } finally {
      setLoading(false);
    }
  }, [classroomId]);

  useEffect(() => {
    if (!classroomId || selectedQuestionId) return;

    loadQuestions();
  }, [classroomId, selectedQuestionId, loadQuestions]);

  const handleCloseThread = useCallback(() => {
    router.push("?tab=questions", { scroll: false });
  }, [router]);

  return (
    <>
      <section className="w-full min-w-0 space-y-3 lg:space-y-4 2xl:space-y-6">
        {/* CABECERA */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0 flex-1 basis-[200px]">
            <h2 className="text-lg lg:text-xl 2xl:text-2xl font-bold text-slate-800 leading-tight">
              {t("questions.title")}
            </h2>

            <p className="mt-1 text-xs lg:text-sm text-slate-500 leading-relaxed">
              {t("questions.description")}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setOpenCreateModal(true)}
            className="
              inline-flex items-center justify-center gap-1.5
              w-full sm:w-auto
              h-9 2xl:h-11
              px-3.5 2xl:px-5
              rounded-lg 2xl:rounded-xl
              bg-cyan-600 hover:bg-cyan-700
              text-white font-semibold
              text-xs 2xl:text-sm
              shadow-sm
              transition-all
              shrink-0
              active:scale-[0.98]
            "
          >
            <Plus className="w-4 h-4 2xl:w-[18px] 2xl:h-[18px]" />

            <span>{t("questions.new_question")}</span>
          </button>
        </div>

        {/* ESTADO DE CARGA */}
        {loading && (
          <div
            className="
              bg-white
              rounded-xl 2xl:rounded-2xl
              border border-slate-200
              shadow-sm
              px-4 py-10 2xl:py-16
              flex flex-col items-center justify-center
              text-center
            "
          >
            <div className="relative">
              <div
                className="
                  absolute inset-0
                  rounded-full
                  border-[3px]
                  border-cyan-200
                  border-t-cyan-600
                  animate-spin
                "
              />

              <div
                className="
                  w-16 h-16
                  2xl:w-20 2xl:h-20
                  rounded-full bg-white
                  flex items-center justify-center
                  p-2
                "
              >
                <img
                  src="/logo2.png"
                  alt={t("questions.institute")}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            <h3 className="mt-4 text-base 2xl:text-xl font-bold text-slate-900">
              {t("questions.loading")}
            </h3>

            <p className="mt-1 text-xs 2xl:text-sm text-slate-500">
              {t("questions.loading_wait")}
            </p>
          </div>
        )}

        {/* ESTADO VACÍO */}
        {!loading && questions.length === 0 && (
          <div
            className="
              rounded-xl 2xl:rounded-2xl
              border border-dashed border-slate-300
              bg-slate-50/50
              px-4 py-8 2xl:py-12
              text-center
              flex flex-col items-center justify-center
              gap-2
            "
          >
            <div
              className="
                w-10 h-10
                2xl:w-12 2xl:h-12
                rounded-full bg-slate-100
                flex items-center justify-center
                text-slate-400
              "
            >
              <HelpCircle className="w-5 h-5 2xl:w-6 2xl:h-6" />
            </div>

            <p className="text-sm 2xl:text-base font-semibold text-slate-700">
              {t("questions.empty_title")}
            </p>

            <p className="text-xs 2xl:text-sm text-slate-500 max-w-sm">
              {t("questions.empty_description")}
            </p>
          </div>
        )}

        {/* LISTA DE CONSULTAS */}
        {!loading && questions.length > 0 && (
          <div className="grid grid-cols-1 gap-2.5 lg:gap-3 2xl:gap-4">
            {questions.map((question) => (
              <QuestionCard key={question.id} question={question} />
            ))}
          </div>
        )}
      </section>

      <CreateQuestionModal
        open={openCreateModal}
        classroomId={classroomId}
        onClose={() => setOpenCreateModal(false)}
        onCreated={loadQuestions}
      />

      {/* CONVERSACIÓN */}
      {selectedQuestionId && (
        <QuestionThread
          key={selectedQuestionId}
          questionId={selectedQuestionId}
          onClose={handleCloseThread}
        />
      )}
    </>
  );
}
