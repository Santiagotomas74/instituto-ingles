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
  PenLine,
  type LucideIcon,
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

  /* ========================================= */
  /* BOLETÍN NO DISPONIBLE */
  /* ========================================= */

  if (!data.success) {
    return (
      <>
        <Navbar />

        <main
          style={{ background: "#172554" }}
          className="min-h-[75vh] flex items-center justify-center px-4 py-8 lg:py-12"
        >
          <div className="relative overflow-hidden w-full max-w-sm 2xl:max-w-md bg-white rounded-2xl 2xl:rounded-3xl border border-slate-200 shadow-xl p-5 sm:p-6 2xl:p-8 text-center">
            <div className="absolute -top-12 -right-12 w-36 h-36 bg-blue-100 rounded-full blur-3xl opacity-70" />

            <div className="absolute -bottom-12 -left-12 w-36 h-36 bg-cyan-100 rounded-full blur-3xl opacity-70" />

            <div className="relative z-10">
              <div className="w-12 h-12 2xl:w-16 2xl:h-16 mx-auto mb-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center">
                <Lock className="w-6 h-6 2xl:w-8 2xl:h-8" />
              </div>

              <p className="text-[10px] 2xl:text-xs uppercase font-semibold tracking-[2px] text-blue-600 mb-2">
                Instituto de Inglés I.N.K
              </p>

              <h1 className="text-xl 2xl:text-2xl font-bold text-slate-900">
                Boletín no disponible
              </h1>

              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                El boletín solicitado para el DNI{" "}
                <span className="font-bold text-slate-800">{dni}</span> no se
                encuentra disponible o aún no ha sido habilitado por la
                coordinación.
              </p>

              <div className="mt-4 bg-slate-50 border border-slate-200 rounded-xl p-3 2xl:p-4 text-left text-xs text-slate-600 flex items-start gap-2.5">
                <Building2 className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />

                <span>
                  Si tenés dudas sobre la habilitación o el estado del
                  documento, comunicate directamente con el instituto.
                </span>
              </div>

              <Link
                href="/"
                style={{
                  backgroundColor: "#1d4ed8",
                  color: "#ffffff",
                }}
                className="mt-5 w-full min-h-10 2xl:min-h-12 px-4 py-2.5 inline-flex items-center justify-center gap-2 rounded-xl text-sm font-semibold transition-all shadow-md hover:opacity-90"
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

  /* ========================================= */
  /* BOLETINES DISPONIBLES */
  /* ========================================= */

  const boletines = data.boletines ?? (data.boletin ? [data.boletin] : []);

  /* ========================================= */
  /* SELECCIÓN DE BOLETINES */
  /* ========================================= */

  if (boletines.length > 1 && !selectedId) {
    return (
      <>
        <Navbar />

        <main
          style={{ backgroundColor: "#f1f5f9" }}
          className="min-h-[80vh] px-4 sm:px-6 py-8 lg:py-10 2xl:py-16"
        >
          <div className="max-w-5xl mx-auto">
            {/* ENCABEZADO */}

            <div className="text-center mb-6 2xl:mb-10">
              <div className="w-12 h-12 2xl:w-16 2xl:h-16 rounded-xl 2xl:rounded-2xl bg-blue-100 border border-blue-200 text-blue-700 flex items-center justify-center mx-auto mb-3 2xl:mb-5">
                <FileText className="w-6 h-6 2xl:w-8 2xl:h-8" />
              </div>

              <p className="text-[10px] 2xl:text-xs uppercase tracking-[3px] font-semibold text-blue-600">
                Instituto de Inglés I.N.K
              </p>

              <h1 className="text-2xl lg:text-3xl 2xl:text-4xl font-bold tracking-tight text-slate-900 mt-2">
                Mis boletines académicos
              </h1>

              <p className="text-sm 2xl:text-base text-slate-600 mt-2 max-w-xl mx-auto">
                Encontramos {boletines.length} boletines asociados a tu DNI.
                Seleccioná cuál querés consultar.
              </p>
            </div>

            {/* CARDS */}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4 2xl:gap-6 items-stretch">
              {boletines.map((item: any) => (
                <article
                  key={item.id}
                  className="flex flex-col h-full min-w-0 bg-white border border-slate-200 rounded-2xl 2xl:rounded-3xl shadow-sm hover:shadow-lg hover:border-blue-300 transition-all duration-300 overflow-hidden"
                >
                  {/* HEADER CARD */}

                  <div
                    style={{
                      backgroundColor: "#1e3a8a",
                      color: "#ffffff",
                    }}
                    className="relative overflow-hidden p-4 2xl:p-6"
                  >
                    <div className="absolute -right-8 -top-12 w-36 h-36 rounded-full bg-white/10 pointer-events-none" />

                    <div className="relative flex items-start justify-between gap-3">
                      <div className="w-10 h-10 2xl:w-12 2xl:h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
                        <GraduationCap className="w-5 h-5 2xl:w-6 2xl:h-6" />
                      </div>

                      <span className="text-[10px] 2xl:text-xs font-semibold bg-white/10 border border-white/20 rounded-full px-2.5 py-1">
                        Boletín académico
                      </span>
                    </div>

                    <h2
                      style={{ color: "#ffffff" }}
                      className="relative mt-3 text-lg 2xl:text-2xl font-bold [overflow-wrap:anywhere]"
                    >
                      {item.nivel || "Curso sin especificar"}
                    </h2>
                  </div>

                  {/* INFORMACIÓN */}

                  <div className="flex-1 p-4 2xl:p-6">
                    <div className="rounded-xl border border-slate-200 bg-slate-50 divide-y divide-slate-200">
                      <ReportInfoRow
                        icon={Calendar}
                        label="Año"
                        value={item.anio || "No especificado"}
                      />

                      <ReportInfoRow
                        icon={BookOpen}
                        label="Aula"
                        value={item.classroom || "Sin aula"}
                      />

                      <ReportInfoRow
                        icon={User}
                        label="Profesor"
                        value={
                          `${
                            item.teacher_nombre ?? item.profesor_nombre ?? ""
                          } ${
                            item.teacher_apellido ??
                            item.profesor_apellido ??
                            ""
                          }`.trim() || "No asignado"
                        }
                      />
                    </div>
                  </div>

                  {/* ACCIÓN */}

                  <div className="px-4 pb-4 2xl:px-6 2xl:pb-6 mt-auto">
                    <Link
                      href={`/boletin/${dni}?id=${encodeURIComponent(item.id)}`}
                      style={{
                        backgroundColor: "#1d4ed8",
                        color: "#ffffff",
                      }}
                      className="w-full min-h-10 2xl:min-h-12 px-4 py-2.5 inline-flex items-center justify-center gap-2 rounded-xl text-sm font-semibold transition-all hover:opacity-90"
                    >
                      <Eye className="w-4 h-4 2xl:w-5 2xl:h-5" />
                      Ver boletín
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div className="text-center mt-6 2xl:mt-10">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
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

  /* ========================================= */
  /* BOLETÍN SELECCIONADO */
  /* ========================================= */

  const boletin =
    boletines.length === 1
      ? boletines[0]
      : boletines.find((item: any) => String(item.id) === selectedId);

  /* ========================================= */
  /* BOLETÍN NO ENCONTRADO */
  /* ========================================= */

  if (!boletin) {
    return (
      <>
        <Navbar />

        <main className="min-h-[70vh] flex items-center justify-center px-4 py-10 bg-slate-50">
          <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-sm p-6 2xl:p-8 text-center">
            <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-amber-50 border border-amber-100 text-amber-600 flex items-center justify-center">
              <Lock className="w-7 h-7" />
            </div>

            <h1 className="text-xl 2xl:text-2xl font-bold text-slate-900">
              Boletín no encontrado
            </h1>

            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              El boletín seleccionado no está disponible para este DNI.
            </p>

            <Link
              href={`/boletin/${dni}`}
              style={{
                backgroundColor: "#1d4ed8",
                color: "#ffffff",
              }}
              className="mt-5 min-h-10 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all hover:opacity-90"
            >
              <ArrowLeft size={16} />
              Volver a mis boletines
            </Link>
          </div>
        </main>

        <Footer />
      </>
    );
  }

  /* ========================================= */
  /* FECHA DEL EXAMEN FINAL */
  /* ========================================= */

  const fechaExamenRaw = boletin.fecha_exam_final;

  const fechaExamen = fechaExamenRaw
    ? (() => {
        const valor = String(fechaExamenRaw).trim();
        const fecha = valor.split("T")[0];

        const isoMatch = fecha.match(/^(\d{4})-(\d{2})-(\d{2})$/);

        if (isoMatch) {
          return `${isoMatch[3]}/${isoMatch[2]}/${isoMatch[1]}`;
        }

        const localMatch = fecha.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);

        if (localMatch) {
          return fecha;
        }

        return valor;
      })()
    : "";

  /* ========================================= */
  /* VALIDACIONES DE CONTENIDO */
  /* ========================================= */

  const tieneExamenFinal = [
    fechaExamenRaw,
    boletin.written_exam_final,
    boletin.oral_exam_final,
    boletin.average_exam_final,
    boletin.observacion_final,
  ].some(hasValue);

  const tieneNotasMock = [
    boletin.mock1_written,
    boletin.mock1_oral,
    boletin.mock2_written,
    boletin.mock2_oral,
    boletin.mock3_written,
    boletin.mock3_oral,
    boletin.mock4_written,
    boletin.mock4_oral,
  ].some(hasValue);

  const mocks = [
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
  ];

  /* ========================================= */
  /* BOLETÍN ACADÉMICO */
  /* ========================================= */

  return (
    <>
      <Navbar />

      <main
        style={{ backgroundColor: "#f1f5f9" }}
        className="min-h-screen px-3 sm:px-5 lg:px-8 2xl:px-12 py-4 lg:py-6 2xl:py-10"
      >
        <div className="w-full min-w-0 max-w-[1500px] mx-auto bg-white rounded-2xl lg:rounded-3xl border border-slate-200 shadow-lg overflow-hidden">
          {/* ========================================= */}
          {/* ENCABEZADO INSTITUCIONAL */}
          {/* ========================================= */}

          <header
            style={{
              background: "#172554",
              color: "#ffffff",
            }}
            className="relative overflow-hidden px-4 sm:px-6 lg:px-8 2xl:px-12 py-5 lg:py-6 2xl:py-9"
          >
            {/* DECORACIÓN */}

            <div
              aria-hidden="true"
              className="absolute -right-20 -top-24 w-80 h-80 rounded-full pointer-events-none"
              style={{
                backgroundColor: "rgba(255,255,255,0.04)",
              }}
            />

            <div
              aria-hidden="true"
              className="absolute -bottom-28 left-1/3 w-64 h-64 rounded-full pointer-events-none"
              style={{
                backgroundColor: "rgba(255,255,255,0.025)",
              }}
            />

            <div className="relative z-10 flex items-center justify-between gap-3 sm:gap-6">
              <div className="flex-1 min-w-0">
                <p
                  style={{ color: "#bfdbfe" }}
                  className="uppercase tracking-[2px] lg:tracking-[3px] text-[10px] lg:text-xs 2xl:text-sm font-semibold"
                >
                  Instituto de Inglés I.N.K
                </p>

                <h1
                  style={{ color: "#ffffff" }}
                  className="mt-1.5 lg:mt-2 text-2xl sm:text-3xl lg:text-4xl 2xl:text-5xl font-bold tracking-tight leading-tight"
                >
                  Boletín Académico
                </h1>

                <p
                  style={{ color: "#dbeafe" }}
                  className="mt-2 text-xs lg:text-sm 2xl:text-base"
                >
                  Documento académico oficial
                </p>

                <div className="mt-3 2xl:mt-4 flex flex-wrap items-center gap-1.5 sm:gap-2">
                  {hasValue(boletin.anio) && (
                    <span
                      style={{
                        backgroundColor: "rgba(255,255,255,0.1)",
                        borderColor: "rgba(255,255,255,0.2)",
                        color: "#ffffff",
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[10px] lg:text-xs font-medium"
                    >
                      <Calendar size={12} />
                      Ciclo {boletin.anio}
                    </span>
                  )}

                  {hasValue(boletin.nivel) && (
                    <span
                      style={{
                        backgroundColor: "rgba(255,255,255,0.1)",
                        borderColor: "rgba(255,255,255,0.2)",
                        color: "#ffffff",
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[10px] lg:text-xs font-medium"
                    >
                      <GraduationCap size={13} />
                      {boletin.nivel}
                    </span>
                  )}
                </div>
              </div>

              {/* LOGO INSTITUCIONAL */}

              <div
                style={{
                  backgroundColor: "#ffffff",
                  maxWidth: "30%",
                }}
                className="flex items-center justify-center shrink-0 rounded-xl 2xl:rounded-2xl p-2.5 sm:p-3 lg:p-4 2xl:p-5 shadow-sm"
              >
                <img
                  src="/logo3.png"
                  alt="Instituto de Inglés I.N.K"
                  className="block w-auto h-12 sm:h-16 lg:h-20 2xl:h-24 object-contain"
                  style={{
                    maxWidth: "100%",
                    objectFit: "contain",
                  }}
                />
              </div>
            </div>
          </header>

          {/* ========================================= */}
          {/* CONTENIDO */}
          {/* ========================================= */}

          <div className="min-w-0 p-3.5 sm:p-5 lg:p-6 2xl:p-9 space-y-6 lg:space-y-7 2xl:space-y-10">
            {/* VOLVER */}

            {boletines.length > 1 && (
              <Link
                href={`/boletin/${dni}`}
                className="inline-flex items-center justify-center gap-2 min-h-9 2xl:min-h-11 px-3 2xl:px-4 py-2 rounded-lg 2xl:rounded-xl border border-blue-200 bg-blue-50 text-blue-700 font-medium text-xs lg:text-sm hover:bg-blue-100 transition-colors"
              >
                <ArrowLeft size={15} />
                Volver a mis boletines
              </Link>
            )}

            {/* ========================================= */}
            {/* INFORMACIÓN DEL ESTUDIANTE */}
            {/* ========================================= */}

            <section className="min-w-0">
              <SectionHeader
                icon={User}
                title="Información del estudiante"
                description="Datos personales y académicos"
                color="blue"
              />

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3 2xl:gap-4 items-stretch">
                <InfoCard
                  title="Alumno"
                  value={[
                    boletin.estudiante_nombre,
                    boletin.estudiante_apellido,
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  icon={User}
                />

                <InfoCard
                  title="Aula"
                  value={boletin.classroom || "Sin aula"}
                  icon={BookOpen}
                />

                <InfoCard
                  title="Level"
                  value={boletin.nivel}
                  icon={GraduationCap}
                />

                <InfoCard title="Year" value={boletin.anio} icon={Calendar} />

                <InfoCard
                  title="Teacher"
                  value={[boletin.profesor_nombre, boletin.profesor_apellido]
                    .filter(Boolean)
                    .join(" ")}
                  icon={User}
                />
              </div>
            </section>

            {/* ========================================= */}
            {/* EXAMEN FINAL */}
            {/* ========================================= */}

            {tieneExamenFinal && (
              <section className="min-w-0 border-t border-slate-200 pt-5 2xl:pt-7">
                <SectionHeader
                  icon={FileText}
                  title="Examen final"
                  description="Resultado del examen final del alumno"
                  color="blue"
                />

                <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3 2xl:gap-5 items-stretch">
                  <FinalExamCard
                    title="Fecha del examen"
                    value={fechaExamen || "Fecha no informada"}
                    icon={Calendar}
                    isDate
                  />

                  <FinalExamCard
                    title="Written Exam"
                    value={boletin.written_exam_final}
                    icon={PenLine}
                  />

                  <FinalExamCard
                    title="Oral Exam"
                    value={boletin.oral_exam_final}
                    icon={User}
                  />

                  <FinalExamCard
                    title="Average Exam"
                    value={boletin.average_exam_final}
                    icon={GraduationCap}
                    highlighted
                  />
                </div>

                {/* OBSERVACIÓN EXAMEN FINAL */}

                {boletin.observacion_final?.trim() && (
                  <div className="mt-3 2xl:mt-5">
                    <ObservationCard
                      title="Observación del examen final"
                      value={boletin.observacion_final}
                    />
                  </div>
                )}
              </section>
            )}

            {/* ========================================= */}
            {/* EXÁMENES MOCK */}
            {/* ========================================= */}

            {tieneNotasMock && (
              <section className="min-w-0 border-t border-slate-200 pt-5 2xl:pt-7">
                <SectionHeader
                  icon={ClipboardList}
                  title="Exámenes Mock"
                  description="Calificaciones de los exámenes de práctica del alumno."
                  color="cyan"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 2xl:gap-5 items-stretch">
                  {mocks.map((mock) => (
                    <MockCard
                      key={mock.number}
                      number={mock.number}
                      written={mock.written}
                      oral={mock.oral}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* ========================================= */}
            {/* CALIFICACIONES */}
            {/* ========================================= */}

            <section className="min-w-0 border-t border-slate-200 pt-5 2xl:pt-7">
              <SectionHeader
                icon={GraduationCap}
                title="Calificaciones"
                description="Rendimiento académico del alumno"
                color="blue"
              />

              <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3 2xl:gap-5 items-stretch">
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
                  highlighted
                />
              </div>
            </section>

            {/* ========================================= */}
            {/* BEHAVIOUR */}
            {/* ========================================= */}

            <section className="min-w-0 border-t border-slate-200 pt-5 2xl:pt-7">
              <SectionHeader
                icon={ClipboardCheck}
                title="Behaviour"
                description="Seguimiento conductual"
                color="blue"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 2xl:gap-5 items-stretch">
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
                  highlighted
                />
              </div>
            </section>

            {/* ========================================= */}
            {/* OBSERVACIONES */}
            {/* ========================================= */}

            <section className="min-w-0 border-t border-slate-200 pt-5 2xl:pt-7">
              <SectionHeader
                icon={BookOpen}
                title="Observaciones"
                description="Comentarios académicos"
                color="slate"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-3 2xl:gap-5 items-stretch">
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
                  highlighted
                />
              </div>
            </section>

            {/* ========================================= */}
            {/* FIRMAS INSTITUCIONALES */}
            {/* ========================================= */}

            <section className="min-w-0 border-t border-slate-200 pt-5 2xl:pt-7">
              <SectionHeader
                icon={PenLine}
                title="Firmas institucionales"
                description="Profesor responsable y coordinación académica"
                color="slate"
              />

              <div
                style={{
                  backgroundColor: "#ffffff",
                  borderColor: "#dbe3ed",
                }}
                className="grid grid-cols-2 items-end gap-4 sm:gap-8 lg:gap-12 2xl:gap-16 min-w-0 overflow-hidden border rounded-xl 2xl:rounded-2xl p-3 sm:p-5 2xl:p-7"
              >
                <SignatureCard
                  title="Firma del profesor"
                  image={boletin.teacher_firma_url || boletin.firma_url}
                />

                <SignatureCard
                  title="Firma del coordinador"
                  image={boletin.admin_firma_url}
                />
              </div>
            </section>

            {/* ========================================= */}
            {/* CONFIRMACIÓN DEL BOLETÍN */}
            {/* ========================================= */}

            <div className="w-full min-w-0">
              <ConfirmacionBoletin
                boletinId={boletin.id}
                esMayorEdad={boletin.es_mayor_edad}
              />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

/* ========================================= */
/* HELPERS */
/* ========================================= */

function hasValue(value: unknown) {
  return value !== null && value !== undefined && String(value).trim() !== "";
}

function displayValue(
  value: string | number | null | undefined,
  fallback = "—",
) {
  return hasValue(value) ? String(value) : fallback;
}

/* ========================================= */
/* SECTION HEADER */
/* ========================================= */

type SectionColor = "blue" | "cyan" | "slate";

function SectionHeader({
  icon: Icon,
  title,
  description,
  color = "blue",
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  color?: SectionColor;
}) {
  const colors = {
    blue: {
      backgroundColor: "#eff6ff",
      color: "#1d4ed8",
      borderColor: "#dbeafe",
    },
    cyan: {
      backgroundColor: "#ecfeff",
      color: "#0e7490",
      borderColor: "#cffafe",
    },
    slate: {
      backgroundColor: "#f1f5f9",
      color: "#475569",
      borderColor: "#e2e8f0",
    },
  };

  return (
    <div className="flex items-center gap-2.5 2xl:gap-3 mb-3 2xl:mb-5">
      <div
        style={colors[color]}
        className="w-9 h-9 lg:w-10 lg:h-10 2xl:w-12 2xl:h-12 rounded-lg 2xl:rounded-xl border flex items-center justify-center shrink-0"
      >
        <Icon className="w-5 h-5 2xl:w-6 2xl:h-6" />
      </div>

      <div className="min-w-0">
        <h2
          style={{ color: "#0f172a" }}
          className="text-base lg:text-lg 2xl:text-2xl font-bold tracking-tight leading-tight"
        >
          {title}
        </h2>

        <p
          style={{ color: "#475569" }}
          className="mt-0.5 text-xs 2xl:text-sm leading-relaxed"
        >
          {description}
        </p>
      </div>
    </div>
  );
}

/* ========================================= */
/* REPORT INFO ROW */
/* ========================================= */

function ReportInfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string | number | null | undefined;
}) {
  return (
    <div className="flex items-center gap-2.5 p-2.5 2xl:p-3 min-w-0">
      <div
        style={{
          backgroundColor: "#ffffff",
          borderColor: "#e2e8f0",
          color: "#1d4ed8",
        }}
        className="w-8 h-8 2xl:w-9 2xl:h-9 rounded-lg border flex items-center justify-center shrink-0"
      >
        <Icon size={15} />
      </div>

      <div className="min-w-0">
        <p style={{ color: "#64748b" }} className="text-[11px] 2xl:text-xs">
          {label}
        </p>

        <p
          style={{ color: "#334155" }}
          className="text-xs 2xl:text-sm font-semibold [overflow-wrap:anywhere]"
        >
          {displayValue(value)}
        </p>
      </div>
    </div>
  );
}

/* ========================================= */
/* INFO CARD */
/* ========================================= */

function InfoCard({
  title,
  value,
  icon: Icon,
}: {
  title: string;
  value: string | number | null | undefined;
  icon: LucideIcon;
}) {
  return (
    <article
      style={{
        backgroundColor: "#f8fafc",
        borderColor: "#dbe3ed",
      }}
      className="min-w-0 h-full border rounded-xl 2xl:rounded-2xl p-3 2xl:p-5"
    >
      <div className="flex items-center gap-1.5 mb-2">
        <Icon
          style={{ color: "#2563eb" }}
          className="w-3.5 h-3.5 2xl:w-4 2xl:h-4 shrink-0"
        />

        <p
          style={{ color: "#475569" }}
          className="text-[11px] 2xl:text-sm font-medium"
        >
          {title}
        </p>
      </div>

      <h3
        style={{ color: "#0f172a" }}
        className="text-sm 2xl:text-lg font-semibold leading-snug [overflow-wrap:anywhere]"
      >
        {displayValue(value)}
      </h3>
    </article>
  );
}

/* ========================================= */
/* FINAL EXAM CARD */
/* ========================================= */

function FinalExamCard({
  title,
  value,
  icon: Icon,
  highlighted = false,
  isDate = false,
}: {
  title: string;
  value: string | number | null | undefined;
  icon: LucideIcon;
  highlighted?: boolean;
  isDate?: boolean;
}) {
  return (
    <article
      style={{
        background: highlighted ? "#1e3a8a" : "#f8fafc",
        borderColor: highlighted ? "#1e3a8a" : "#dbe3ed",
        color: highlighted ? "#ffffff" : "#0f172a",
        minHeight: 95,
      }}
      className="relative overflow-hidden flex flex-col justify-between min-w-0 rounded-xl 2xl:rounded-2xl p-3 lg:p-4 2xl:p-6 border shadow-sm"
    >
      {highlighted && (
        <div
          aria-hidden="true"
          style={{
            backgroundColor: "rgba(255,255,255,0.06)",
          }}
          className="absolute -right-8 -top-10 w-28 h-28 rounded-full pointer-events-none"
        />
      )}

      <div className="relative flex items-center gap-1.5">
        <Icon
          style={{
            color: highlighted ? "#dbeafe" : "#1d4ed8",
          }}
          className="w-4 h-4 2xl:w-5 2xl:h-5 shrink-0"
        />

        <p
          style={{
            color: highlighted ? "#dbeafe" : "#1e40af",
          }}
          className="text-xs 2xl:text-sm font-medium"
        >
          {title}
        </p>
      </div>

      <h3
        style={{
          color: highlighted ? "#ffffff" : "#0f172a",
        }}
        className={`
          relative mt-2.5
          font-bold leading-tight
          [overflow-wrap:anywhere]
          ${
            isDate
              ? "text-sm lg:text-base 2xl:text-xl"
              : highlighted
                ? "text-2xl lg:text-3xl 2xl:text-4xl"
                : "text-xl lg:text-2xl 2xl:text-3xl"
          }
        `}
      >
        {displayValue(value)}
      </h3>
    </article>
  );
}

/* ========================================= */
/* MOCK CARD */
/* ========================================= */

function MockCard({
  number,
  written,
  oral,
}: {
  number: number;
  written: string | number | null | undefined;
  oral: string | number | null | undefined;
}) {
  return (
    <article
      style={{
        backgroundColor: "#ffffff",
        borderColor: "#cbd5e1",
      }}
      className="flex flex-col h-full min-w-0 border rounded-xl 2xl:rounded-2xl shadow-sm overflow-hidden"
    >
      {/* HEADER */}

      <div
        style={{
          backgroundColor: "#155e75",
          color: "#ffffff",
        }}
        className="relative overflow-hidden px-3 py-2.5 2xl:px-5 2xl:py-4"
      >
        <div
          aria-hidden="true"
          style={{
            backgroundColor: "rgba(255,255,255,0.06)",
          }}
          className="absolute -right-5 -top-10 w-28 h-28 rounded-full pointer-events-none"
        />

        <div className="relative flex items-center justify-between gap-2">
          <div>
            <p
              style={{ color: "#cffafe" }}
              className="text-[10px] 2xl:text-xs font-medium"
            >
              Examen de práctica
            </p>

            <h3
              style={{ color: "#ffffff" }}
              className="text-base lg:text-lg 2xl:text-2xl font-bold mt-0.5"
            >
              Mock {number}
            </h3>
          </div>

          <ClipboardList
            style={{ color: "#ffffff" }}
            className="w-5 h-5 2xl:w-7 2xl:h-7 shrink-0"
          />
        </div>
      </div>

      {/* NOTAS */}

      <div className="flex-1 grid grid-cols-2 gap-2 p-2.5 2xl:gap-3 2xl:p-4">
        <div
          style={{
            backgroundColor: "#ecfeff",
            borderColor: "#cfe8ed",
          }}
          className="min-w-0 rounded-lg 2xl:rounded-xl border p-2.5 2xl:p-4 text-center"
        >
          <p
            style={{ color: "#155e75" }}
            className="text-[10px] 2xl:text-xs font-medium"
          >
            Written Exam
          </p>

          <p
            style={{ color: "#0f172a" }}
            className="mt-1.5 text-xl lg:text-2xl 2xl:text-3xl font-bold [overflow-wrap:anywhere]"
          >
            {displayValue(written)}
          </p>
        </div>

        <div
          style={{
            backgroundColor: "#eff6ff",
            borderColor: "#dbeafe",
          }}
          className="min-w-0 rounded-lg 2xl:rounded-xl border p-2.5 2xl:p-4 text-center"
        >
          <p
            style={{ color: "#1e40af" }}
            className="text-[10px] 2xl:text-xs font-medium"
          >
            Oral Exam
          </p>

          <p
            style={{ color: "#0f172a" }}
            className="mt-1.5 text-xl lg:text-2xl 2xl:text-3xl font-bold [overflow-wrap:anywhere]"
          >
            {displayValue(oral)}
          </p>
        </div>
      </div>
    </article>
  );
}

/* ========================================= */
/* GRADE CARD */
/* ========================================= */

function GradeCard({
  title,
  value,
  ausentes,
  highlighted = false,
}: {
  title: string;
  value: string | number | null | undefined;
  ausentes: string | number | null | undefined;
  highlighted?: boolean;
}) {
  return (
    <article
      style={{
        borderColor: highlighted ? "#93c5fd" : "#dbe3ed",
      }}
      className="flex flex-col h-full min-w-0 rounded-xl 2xl:rounded-2xl overflow-hidden border shadow-sm"
    >
      {/* NOTA */}

      <div
        style={{
          background: highlighted ? "#172554" : "#1d4ed8",
          color: "#ffffff",
        }}
        className="relative overflow-hidden flex-1 px-3 py-4 2xl:px-5 2xl:py-6 text-center"
      >
        <div
          aria-hidden="true"
          style={{
            backgroundColor: "rgba(255,255,255,0.06)",
          }}
          className="absolute -right-8 -top-10 w-28 h-28 rounded-full pointer-events-none"
        />

        <p
          style={{ color: "#dbeafe" }}
          className="relative text-xs 2xl:text-sm font-medium"
        >
          {title}
        </p>

        <div
          style={{ color: "#ffffff" }}
          className="relative mt-2 text-3xl lg:text-4xl 2xl:text-5xl font-bold tracking-tight [overflow-wrap:anywhere]"
        >
          {displayValue(value)}
        </div>
      </div>

      {/* AUSENTES */}

      <div
        style={{ backgroundColor: "#ffffff" }}
        className="px-3 py-2.5 2xl:px-5 2xl:py-4 flex flex-wrap items-center justify-between gap-2"
      >
        <span
          style={{ color: "#475569" }}
          className="text-xs 2xl:text-sm font-medium"
        >
          Ausentes
        </span>

        <span
          style={{
            backgroundColor: "#fef2f2",
            color: "#b91c1c",
          }}
          className="inline-flex items-center justify-center min-w-7 px-2 py-0.5 rounded-md text-sm 2xl:text-base font-bold"
        >
          {displayValue(ausentes)}
        </span>
      </div>
    </article>
  );
}

/* ========================================= */
/* BEHAVIOUR CARD */
/* ========================================= */

function BehaviourCard({
  title,
  value,
  highlighted = false,
}: {
  title: string;
  value: string | null | undefined;
  highlighted?: boolean;
}) {
  return (
    <article
      style={{
        backgroundColor: highlighted ? "#eff6ff" : "#f8fafc",
        borderColor: highlighted ? "#bfdbfe" : "#dbe3ed",
      }}
      className="min-w-0 h-full rounded-xl 2xl:rounded-2xl border p-3 lg:p-4 2xl:p-6"
    >
      <div className="flex items-start gap-1.5 mb-2">
        <ClipboardCheck
          style={{ color: "#1d4ed8" }}
          className="w-3.5 h-3.5 2xl:w-4 2xl:h-4 shrink-0 mt-0.5"
        />

        <p
          style={{ color: "#1e40af" }}
          className="text-xs 2xl:text-sm font-semibold"
        >
          {title}
        </p>
      </div>

      <p
        style={{
          color: hasValue(value) ? "#334155" : "#64748b",
        }}
        className={`
          text-sm 2xl:text-base
          leading-relaxed
          whitespace-pre-wrap
          [overflow-wrap:anywhere]
          ${!hasValue(value) ? "italic" : ""}
        `}
      >
        {displayValue(value, "Sin información")}
      </p>
    </article>
  );
}

/* ========================================= */
/* OBSERVATION CARD */
/* ========================================= */

function ObservationCard({
  title,
  value,
  highlighted = false,
}: {
  title: string;
  value: string | null | undefined;
  highlighted?: boolean;
}) {
  return (
    <article
      style={{
        backgroundColor: highlighted ? "#eff6ff" : "#f8fafc",
        borderColor: highlighted ? "#bfdbfe" : "#dbe3ed",
      }}
      className="min-w-0 h-full rounded-xl 2xl:rounded-2xl border p-3 lg:p-4 2xl:p-6"
    >
      <div className="flex items-center gap-2 mb-2 2xl:mb-3">
        <div
          style={{
            backgroundColor: "#dbeafe",
            color: "#1d4ed8",
          }}
          className="w-7 h-7 2xl:w-9 2xl:h-9 rounded-lg flex items-center justify-center shrink-0"
        >
          <BookOpen className="w-3.5 h-3.5 2xl:w-4 2xl:h-4" />
        </div>

        <h3
          style={{ color: "#1e3a8a" }}
          className="text-xs lg:text-sm 2xl:text-base font-semibold"
        >
          {title}
        </h3>
      </div>

      <p
        style={{
          color: hasValue(value) ? "#334155" : "#64748b",
        }}
        className={`
          text-xs lg:text-sm 2xl:text-base
          leading-relaxed
          whitespace-pre-wrap
          [overflow-wrap:anywhere]
          ${!hasValue(value) ? "italic" : ""}
        `}
      >
        {displayValue(value, "Sin observaciones")}
      </p>
    </article>
  );
}

/* ========================================= */
/* SIGNATURE CARD */
/* ========================================= */

function SignatureCard({
  title,
  image,
}: {
  title: string;
  image: string | null | undefined;
}) {
  return (
    <div
      style={{
        width: "100%",
        maxWidth: 320,
        minWidth: 0,
        margin: "0 auto",
      }}
      className="text-center"
    >
      {/* CONTENEDOR DE LA IMAGEN */}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: 120,
          minHeight: 120,
          maxHeight: 120,
          padding: 8,
          boxSizing: "border-box",
          overflow: "hidden",
        }}
      >
        {image?.trim() ? (
          <img
            src={image}
            alt={title}
            style={{
              display: "block",
              position: "static",
              width: "auto",
              height: "auto",
              maxWidth: "100%",
              maxHeight: 104,
              objectFit: "contain",
              flexShrink: 1,
              margin: "0 auto",
            }}
          />
        ) : (
          <span style={{ color: "#64748b" }} className="text-xs italic">
            Firma no disponible
          </span>
        )}
      </div>

      {/* LÍNEA Y TÍTULO */}

      <div
        style={{
          borderTop: "1px solid #94a3b8",
          paddingTop: 10,
        }}
      >
        <p
          style={{ color: "#334155" }}
          className="text-xs 2xl:text-sm font-semibold"
        >
          {title}
        </p>
      </div>
    </div>
  );
}
