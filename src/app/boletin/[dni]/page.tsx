import {
  GraduationCap,
  Calendar,
  User,
  BookOpen,
  ClipboardCheck,
  ClipboardList,
  ArrowLeft,
  Building2,
  Lock,
  FileText,
  Eye,
} from "lucide-react";
import Link from "next/link";

import ConfirmacionBoletin from "./ConfirmacionBoletin";
import Footer from "../../../components/footer/Footer";
import Navbar from "@/components/navbar/Navbar";

type Props = {
  params: Promise<{
    dni: string;
  }>;
  searchParams: Promise<{
    id?: string;
  }>;
};

export default async function StudentBoletinPage({
  params,
  searchParams,
}: Props) {
  const { dni } = await params;
  const { id: selectedId } = await searchParams;

  const res = await fetch(`${process.env.BACKEND_URL}/api/boletines/${dni}`, {
    cache: "no-store",
  });

  const data = await res.json();

  if (!data.success) {
    return (
      <>
        <Navbar />
        <main className="min-h-[80vh] bg-gradient-to-br from-slate-950 via-blue-950 to-cyan-950 flex items-center justify-center px-4 py-16">
          <div className="max-w-md w-full bg-white rounded-3xl border border-gray-200 shadow-xl p-8 text-center relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-100 rounded-full blur-2xl opacity-60" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-cyan-100 rounded-full blur-2xl opacity-60" />

            <div className="relative z-10">
              <div className="w-16 h-16 bg-amber-50 border border-amber-200 text-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
                <Lock className="w-8 h-8" />
              </div>

              <p className="text-xs uppercase font-semibold tracking-[3px] text-blue-600 mb-2">
                Instituto de Inglés I.N.K
              </p>

              <h1 className="text-2xl font-bold text-gray-900 mb-3">
                Boletín No Disponible
              </h1>

              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                El boletín solicitado para el DNI{" "}
                <span className="font-bold text-gray-800">{dni}</span> no se
                encuentra disponible o aún no ha sido habilitado por la
                coordinación.
              </p>

              <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 text-left text-xs text-slate-600 mb-8 flex items-start gap-3">
                <Building2 className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                <span>
                  Si tenés dudas sobre la habilitación o el estado del
                  documento, comunicate directamente con el instituto.
                </span>
              </div>

              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold transition-all shadow-md shadow-blue-200"
              >
                <ArrowLeft className="w-4 h-4" />
                Volver al Inicio
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  // Todos los boletines habilitados del estudiante
  const boletines = data.boletines ?? (data.boletin ? [data.boletin] : []);

  // Si tiene varios boletines y todavía no seleccionó uno,
  // mostramos la lista para elegir.
  if (boletines.length > 1 && !selectedId) {
    return (
      <>
        <Navbar />

        <main className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-blue-50 px-4 py-12 md:py-20">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <div className="w-16 h-16 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center mx-auto mb-5">
                <FileText className="w-8 h-8" />
              </div>

              <p className="text-sm uppercase tracking-[3px] font-semibold text-blue-600">
                Instituto de Inglés I.N.K
              </p>

              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
                Mis boletines académicos
              </h1>

              <p className="text-gray-500 mt-3">
                Encontramos {boletines.length} boletines asociados a tu DNI.
                Seleccioná cuál querés consultar.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {boletines.map((item: any) => (
                <div
                  key={item.id}
                  className="bg-white border border-gray-200 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center">
                      <GraduationCap className="w-6 h-6" />
                    </div>

                    <span className="text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-100 rounded-full px-3 py-1">
                      Boletín académico
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-gray-900 mt-5">
                    {item.nivel || "Curso sin especificar"}
                  </h2>

                  <div className="mt-4 space-y-3 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-blue-500" />
                      <span>Año: {item.anio || "No especificado"}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-blue-500" />
                      <span>Aula: {item.classroom || "Sin aula"}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-blue-500" />
                      <span>
                        Profesor:{" "}
                        {`${item.teacher_nombre ?? item.profesor_nombre ?? ""} ${
                          item.teacher_apellido ?? item.profesor_apellido ?? ""
                        }`.trim() || "No asignado"}
                      </span>
                    </div>
                  </div>

                  <Link
                    href={`/boletin/${dni}?id=${encodeURIComponent(item.id)}`}
                    className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-colors"
                  >
                    <Eye className="w-5 h-5" />
                    Ver boletín
                  </Link>
                </div>
              ))}
            </div>

            <div className="text-center mt-10">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Volver al inicio
              </Link>
            </div>
          </div>
        </main>

        <Footer />
      </>
    );
  }

  // Si tiene uno solo, lo mostramos directamente.
  // Si tiene varios, buscamos el que seleccionó.
  const boletin =
    boletines.length === 1
      ? boletines[0]
      : boletines.find((item: any) => String(item.id) === selectedId);

  // Si el ID seleccionado no pertenece a sus boletines,
  // no mostramos información de otro boletín.
  if (!boletin) {
    return (
      <>
        <Navbar />

        <main className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center bg-slate-50">
          <Lock className="w-12 h-12 text-amber-500 mb-4" />

          <h1 className="text-2xl font-bold text-gray-900">
            Boletín no encontrado
          </h1>

          <p className="text-gray-500 mt-2">
            El boletín seleccionado no está disponible para este DNI.
          </p>

          <Link
            href={`/boletin/${dni}`}
            className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-colors"
          >
            <ArrowLeft size={18} />
            Volver a mis boletines
          </Link>
        </main>

        <Footer />
      </>
    );
  }

  const fechaExamenRaw = boletin.fecha_exam_final;

  const fechaExamen = fechaExamenRaw
    ? (() => {
        const valor = String(fechaExamenRaw).trim();
        const fecha = valor.split("T")[0];

        // PostgreSQL DATE: YYYY-MM-DD
        const isoMatch = fecha.match(/^(\d{4})-(\d{2})-(\d{2})$/);

        if (isoMatch) {
          return `${isoMatch[3]}/${isoMatch[2]}/${isoMatch[1]}`;
        }

        // Formato DD/MM/YYYY
        const localMatch = fecha.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);

        if (localMatch) {
          return fecha;
        }

        // Formato ISO con barras u otros datos inesperados
        return valor;
      })()
    : "";

  const tieneExamenFinal = [
    fechaExamenRaw,
    boletin.written_exam_final,
    boletin.oral_exam_final,
    boletin.average_exam_final,
    boletin.observacion_final,
  ].some(
    (value) =>
      value !== null && value !== undefined && String(value).trim() !== "",
  );
  const tieneNotasMock = [
    boletin.mock1_written,
    boletin.mock1_oral,
    boletin.mock2_written,
    boletin.mock2_oral,
    boletin.mock3_written,
    boletin.mock3_oral,
    boletin.mock4_written,
    boletin.mock4_oral,
  ].some(
    (value) =>
      value !== null && value !== undefined && String(value).trim() !== "",
  );
  return (
    <>
      <Navbar />
      <main
        className="
    min-h-screen
    bg-gradient-to-br
    from-slate-100
    via-white
    to-blue-50
    
    px-0
  "
      >
        <div
          className="
      w-full
      bg-white
      shadow-2xl
      overflow-hidden
      border-y
      border-gray-200
    
    "
        >
          {/* Header */}
          <div
            className="
            bg-gradient-to-r
            from-blue-700
            to-cyan-600
            text-white
            px-8
            py-10
            relative
          "
          >
            <div
              className="
              absolute
              inset-0
              bg-[url('/noise.png')]
              opacity-10
            "
            />

            <div className="relative z-10">
              <div
                className="
    flex
    flex-col
    md:flex-row
    items-center
    md:items-start
    justify-between
    gap-6
    text-center
    md:text-left
  "
              >
                <div>
                  <p className="uppercase tracking-[4px] text-cyan-100 text-sm">
                    Instituto de Inglés I.N.K
                  </p>

                  <h1
                    className="
                    mt-3
                    text-4xl
                    md:text-5xl
                    font-bold
                  "
                  >
                    Boletín Académico
                  </h1>

                  <p className="mt-4 text-blue-100">
                    Documento académico oficial
                  </p>
                </div>

                <img
                  src="/logo3.png"
                  alt="Logo"
                  className="
                  h-24
                  md:h-32
                  w-auto
                  object-contain
                  mx-auto
                  md:mx-0
                "
                />
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="p-8 md:p-12">
            {boletines.length > 1 && (
              <Link
                href={`/boletin/${dni}`}
                className="mb-8 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-blue-200 bg-blue-50 text-blue-700 font-medium text-sm hover:bg-blue-100 transition-colors"
              >
                <ArrowLeft size={17} />
                Volver a mis boletines
              </Link>
            )}
            {/* Student Info */}
            <section>
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="
                  w-12
                  h-12
                  rounded-2xl
                  bg-blue-100
                  text-blue-700
                  flex
                  items-center
                  justify-center
                "
                >
                  <User className="w-6 h-6" />
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    Información del estudiante
                  </h2>

                  <p className="text-gray-500">Datos personales y académicos</p>
                </div>
              </div>

              <div
                className="
    grid
    grid-cols-1
    sm:grid-cols-2
    xl:grid-cols-4
    gap-5
  "
              >
                <InfoCard
                  title="Alumno"
                  value={`${boletin.estudiante_nombre} ${boletin.estudiante_apellido}`}
                />

                {/* <InfoCard title="DNI" value={String(boletin.dni)} /> */}
                <InfoCard
                  title="Aula"
                  value={boletin.classroom || "Sin aula"}
                />

                <InfoCard title="Level" value={boletin.nivel} />

                <InfoCard title="Year" value={String(boletin.anio)} />

                <InfoCard
                  title="Teacher"
                  value={`${boletin.profesor_nombre} ${boletin.profesor_apellido}`}
                />

                {/* Attendance
              <InfoCard title="Ausentes" value={String(boletin.ausentes)} />

              <InfoCard title="Promedio" value={String(boletin.promedio)} /> */}
              </div>
            </section>

            {/* Examen Final */}
            {tieneExamenFinal && (
              <section className="mt-14">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-violet-100 text-violet-700 flex items-center justify-center">
                    <FileText className="w-6 h-6" />
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      Examen final
                    </h2>
                    <p className="text-gray-500">
                      Resultado del examen final del alumno
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                  {/* Fecha del examen */}
                  <div className="bg-violet-50 border border-violet-100 rounded-3xl p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="w-5 h-5 text-violet-600" />

                      <p className="text-sm text-violet-600 font-medium">
                        Fecha del examen
                      </p>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900">
                      {fechaExamen || "Fecha no informada"}
                    </h3>
                  </div>

                  {/* Written Exam */}
                  <div className="bg-violet-50 border border-violet-100 rounded-3xl p-6">
                    <p className="text-sm text-violet-600 mb-2 font-medium">
                      Written Exam
                    </p>
                    <h3 className="text-3xl font-bold text-gray-900">
                      {boletin.written_exam_final || "—"}
                    </h3>
                  </div>

                  {/* Oral Exam */}
                  <div className="bg-violet-50 border border-violet-100 rounded-3xl p-6">
                    <p className="text-sm text-violet-600 mb-2 font-medium">
                      Oral Exam
                    </p>
                    <h3 className="text-3xl font-bold text-gray-900">
                      {boletin.oral_exam_final || "—"}
                    </h3>
                  </div>

                  {/* Average */}
                  <div className="bg-gradient-to-br from-violet-600 to-purple-600 text-white rounded-3xl p-6 shadow-lg">
                    <p className="text-sm text-violet-100 mb-2 font-medium">
                      Average Exam
                    </p>
                    <h3 className="text-4xl font-bold">
                      {boletin.average_exam_final || "—"}
                    </h3>
                  </div>
                </div>

                {/* Observación del examen final */}
                {boletin.observacion_final?.trim() && (
                  <div className="mt-5 bg-orange-50 border border-orange-100 rounded-3xl p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <BookOpen className="w-5 h-5 text-orange-700" />
                      <h3 className="font-semibold text-orange-900">
                        Observación del examen final
                      </h3>
                    </div>

                    <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                      {boletin.observacion_final}
                    </p>
                  </div>
                )}
              </section>
            )}
            {/* =====================================================
    EXÁMENES MOCK
===================================================== */}

            {tieneNotasMock && (
              <section className="mt-14">
                {/* HEADER */}
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="
          w-12
          h-12
          rounded-2xl
          bg-cyan-100
          text-cyan-700
          flex
          items-center
          justify-center
        "
                  >
                    <ClipboardList className="w-6 h-6" />
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      Exámenes Mock
                    </h2>

                    <p className="text-gray-500">
                      Calificaciones de los exámenes de práctica del alumno.
                    </p>
                  </div>
                </div>

                {/* MOCK CARDS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                  {[
                    {
                      number: 1,
                      written: boletin.mock1_written,
                      oral: boletin.mock1_oral,
                    },
                    {
                      number: 2,
                      written: boletin.mock2_written,
                      oral: boletin.mock2_oral,
                    },
                    {
                      number: 3,
                      written: boletin.mock3_written,
                      oral: boletin.mock3_oral,
                    },
                    {
                      number: 4,
                      written: boletin.mock4_written,
                      oral: boletin.mock4_oral,
                    },
                  ].map((mock) => (
                    <div
                      key={mock.number}
                      className="
            bg-white
            border
            border-cyan-100
            rounded-3xl
            shadow-lg
            overflow-hidden
          "
                    >
                      {/* HEADER CARD */}
                      <div
                        className="
              bg-gradient-to-br
              from-cyan-600
              to-blue-600
              text-white
              px-6
              py-5
            "
                      >
                        <p className="text-cyan-100 text-sm font-medium">
                          Examen de práctica
                        </p>

                        <h3 className="text-2xl font-bold mt-1">
                          Mock {mock.number}
                        </h3>
                      </div>

                      {/* GRADES */}
                      <div className="p-5 space-y-4">
                        {/* WRITTEN */}
                        <div
                          className="
                bg-cyan-50
                border
                border-cyan-100
                rounded-2xl
                p-4
              "
                        >
                          <p className="text-sm text-cyan-700 font-medium">
                            Written Exam
                          </p>

                          <p className="text-3xl font-bold text-gray-900 mt-2">
                            {mock.written ?? "—"}
                          </p>
                        </div>

                        {/* ORAL */}
                        <div
                          className="
                bg-blue-50
                border
                border-blue-100
                rounded-2xl
                p-4
              "
                        >
                          <p className="text-sm text-blue-700 font-medium">
                            Oral Exam
                          </p>

                          <p className="text-3xl font-bold text-gray-900 mt-2">
                            {mock.oral ?? "—"}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Grades */}
            <section className="mt-14">
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="
                  w-12
                  h-12
                  rounded-2xl
                  bg-cyan-100
                  text-cyan-700
                  flex
                  items-center
                  justify-center
                "
                >
                  <GraduationCap className="w-6 h-6" />
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    Calificaciones
                  </h2>

                  <p className="text-gray-500">
                    Rendimiento académico del alumno
                  </p>
                </div>
              </div>

              <div
                className="
                grid
                grid-cols-2
                md:grid-cols-4
                gap-6
              "
              >
                <GradeCard
                  title="Nota 1"
                  value={boletin.nota_1}
                  ausentes={boletin.ausentes}
                />

                <GradeCard
                  title="Nota 2"
                  value={boletin.nota_2}
                  ausentes={boletin.ausentes_2}
                />

                <GradeCard
                  title="Nota 3"
                  value={boletin.nota_3}
                  ausentes={boletin.ausentes_3}
                />

                <GradeCard
                  title="Promedio"
                  value={boletin.promedio}
                  ausentes={boletin.ausentes_promedio}
                />
              </div>
            </section>

            {/* Behaviour */}
            <section className="mt-14">
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="
                  w-12
                  h-12
                  rounded-2xl
                  bg-purple-100
                  text-purple-700
                  flex
                  items-center
                  justify-center
                "
                >
                  <ClipboardCheck className="w-6 h-6" />
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    Behaviour
                  </h2>

                  <p className="text-gray-500">Seguimiento conductual</p>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-5">
                <BehaviourCard
                  title="Primer trimestre"
                  value={boletin.behaviour_1}
                />

                <BehaviourCard
                  title="Segundo trimestre"
                  value={boletin.behaviour_2}
                />

                <BehaviourCard
                  title="Tercer trimestre"
                  value={boletin.behaviour_3}
                />

                <BehaviourCard
                  title="Comportamiento final"
                  value={boletin.behaviour_final}
                />
              </div>
            </section>

            {/* Observations */}
            <section className="mt-14">
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="
                  w-12
                  h-12
                  rounded-2xl
                  bg-orange-100
                  text-orange-700
                  flex
                  items-center
                  justify-center
                "
                >
                  <BookOpen className="w-6 h-6" />
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    Observaciones
                  </h2>

                  <p className="text-gray-500">Comentarios académicos</p>
                </div>
              </div>

              <div className="space-y-5">
                <ObservationCard
                  title="Observación 1"
                  value={boletin.observaciones_1}
                />

                <ObservationCard
                  title="Observación 2"
                  value={boletin.observaciones_2}
                />

                <ObservationCard
                  title="Observación 3"
                  value={boletin.observaciones_3}
                />
                <ObservationCard
                  title="Observación final"
                  value={boletin.observaciones_final}
                />
              </div>
            </section>

            {/* Signatures */}
            <section className="mt-16">
              <div
                className="
      grid
      grid-cols-1
      md:grid-cols-2
      gap-10
      bg-gray-50
      px-6
      py-8
      items-end
    "
              >
                <SignatureCard
                  title="Firma del profesor"
                  image={boletin.teacher_firma_url}
                />

                <SignatureCard
                  title="Firma del coordinador"
                  image={boletin.admin_firma_url}
                />
              </div>
            </section>
            <ConfirmacionBoletin
              boletinId={boletin.id}
              esMayorEdad={boletin.es_mayor_edad}
            />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

/* COMPONENTS */

function InfoCard({ title, value }: { title: string; value: string }) {
  return (
    <div
      className="
        bg-gray-50
        border
        border-gray-100
        rounded-3xl
        p-5
      "
    >
      <p className="text-sm text-gray-500 mb-2">{title}</p>

      <h3 className="text-lg font-semibold text-gray-900">{value}</h3>
    </div>
  );
}

function GradeCard({
  title,
  value,
  ausentes,
}: {
  title: string;
  value: number;
  ausentes: number;
}) {
  return (
    <div
      className="
        rounded-3xl
        overflow-hidden
        shadow-xl
        border
        border-blue-200
      "
    >
      {/* Top */}
      <div
        className="
          bg-gradient-to-br
          from-blue-600
          to-cyan-500
          text-white
          p-8
          text-center
        "
      >
        <p className="text-blue-100">{title}</p>

        <div className="text-5xl font-bold mt-4">{value}</div>
      </div>

      {/* Bottom */}
      <div
        className="
          bg-white
          px-6
          py-4
          flex
          items-center
          justify-between
        "
      >
        <span className="text-gray-500 font-medium">Ausentes</span>

        <span
          className="
            text-lg
            font-bold
            text-red-500
          "
        >
          {ausentes}
        </span>
      </div>
    </div>
  );
}

function BehaviourCard({ title, value }: { title: string; value: string }) {
  return (
    <div
      className="
        bg-purple-50
        border
        border-purple-100
        rounded-3xl
        p-6
      "
    >
      <p className="text-sm text-purple-700 mb-3 font-medium">{title}</p>

      <p className="text-gray-700 leading-relaxed">{value}</p>
    </div>
  );
}

function ObservationCard({ title, value }: { title: string; value: string }) {
  return (
    <div
      className="
        bg-orange-50
        border
        border-orange-100
        rounded-3xl
        p-6
      "
    >
      <h3 className="font-semibold text-orange-900 mb-3">{title}</h3>

      <p className="text-gray-700 leading-relaxed">{value}</p>
    </div>
  );
}
function SignatureCard({ title, image }: { title: string; image: string }) {
  return (
    <div className="w-full text-center">
      {/* Área de la firma */}
      <div className="h-44 flex items-center justify-center">
        {image ? (
          <img
            src={image}
            alt={title}
            className="
              max-h-full
              max-w-full
              object-contain
            "
          />
        ) : (
          <div className="h-full w-full" />
        )}
      </div>

      {/* Línea y título */}
      <div className="border-t border-gray-400 pt-2">
        <p className="text-sm font-medium text-gray-700">{title}</p>
      </div>
    </div>
  );
}
