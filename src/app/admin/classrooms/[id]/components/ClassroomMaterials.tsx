"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";

import {
  Download,
  Upload,
  FileText,
  LinkIcon,
  BookOpen,
  Eye,
  EyeOff,
  Pencil,
  Trash2,
  Layers,
  Video,
  Image as ImageIcon,
  Headphones,
  Presentation,
  Dumbbell,
  AlertCircle,
} from "lucide-react";

import EditMaterialModal from "./EditMaterialModal";
import type { Material } from "@/types/material";

type Props = {
  classroomId: string;
  materials: Material[];
};

/* ========================================= */
/* CATEGORÍAS */
/* ========================================= */

const categoryLabels: Record<string, string> = {
  grammar: "Grammar",
  vocabulary: "Vocabulary",
  reading: "Reading",
  listening: "Listening",
  speaking: "Speaking",
  writing: "Writing",
  homework: "Homework",
  exam: "Exam",
};

const subCategoryLabels: Record<string, string> = {
  libro: "Libro",
  documento: "Documento",
  imagen: "Imagen",
  video: "Video",
  audio: "Audio",
  presentacion: "Presentación",
  ejercicio: "Ejercicio",
  guia: "Guía",
  quiz: "Quiz",
  texto: "Material escrito",
};

/* ========================================= */
/* COMPONENTE PRINCIPAL */
/* ========================================= */

export default function ClassroomMaterials({
  classroomId,
  materials: initialMaterials,
}: Props) {
  const [materials, setMaterials] = useState(initialMaterials);

  const [editingMaterial, setEditingMaterial] = useState<Material | null>(null);

  /* ========================================= */
  /* CONTADORES */
  /* ========================================= */

  const publishedCount = materials.filter(
    (material) => material.is_published === true,
  ).length;

  const hiddenCount = materials.filter(
    (material) => material.is_published === false,
  ).length;

  const unknownCount = materials.length - publishedCount - hiddenCount;

  /* ========================================= */
  /* ELIMINAR MATERIAL */
  /* ========================================= */

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      "¿Seguro que querés eliminar este material?",
    );

    if (!confirmed) return;

    try {
      const res = await fetch(`/api/admin/classrooms/materials/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        alert(data.message || "Error eliminando material");
        return;
      }

      setMaterials((prev) => prev.filter((material) => material.id !== id));
    } catch (error) {
      console.error(error);
      alert("Error eliminando material");
    }
  };

  /* ========================================= */
  /* ACTUALIZAR MATERIAL */
  /* ========================================= */

  const handleMaterialUpdated = (updatedMaterial: Material) => {
    setMaterials((prev) =>
      prev.map((material) =>
        material.id === updatedMaterial.id
          ? {
              ...material,
              ...updatedMaterial,
            }
          : material,
      ),
    );

    setEditingMaterial(null);
  };

  /* ========================================= */
  /* ICONOS DE MATERIALES */
  /* ========================================= */

  const getMaterialIcon = (material: Material) => {
    const iconClass = "w-6 h-6 2xl:w-8 2xl:h-8";

    switch (material.sub_category) {
      case "libro":
        return <BookOpen className={iconClass} style={{ color: "#dc2626" }} />;

      case "documento":
        return <FileText className={iconClass} style={{ color: "#ea580c" }} />;

      case "video":
        return <Video className={iconClass} style={{ color: "#2563eb" }} />;

      case "imagen":
        return <ImageIcon className={iconClass} style={{ color: "#9333ea" }} />;

      case "audio":
        return (
          <Headphones className={iconClass} style={{ color: "#db2777" }} />
        );

      case "presentacion":
        return (
          <Presentation className={iconClass} style={{ color: "#d97706" }} />
        );

      case "ejercicio":
        return <Dumbbell className={iconClass} style={{ color: "#16a34a" }} />;

      case "guia":
        return <FileText className={iconClass} style={{ color: "#0891b2" }} />;

      case "quiz":
        return <FileText className={iconClass} style={{ color: "#4f46e5" }} />;

      case "texto":
        return <BookOpen className={iconClass} style={{ color: "#475569" }} />;
    }

    if (material.tipo === "link") {
      return <LinkIcon className={iconClass} style={{ color: "#2563eb" }} />;
    }

    if (material.tipo === "text") {
      return <BookOpen className={iconClass} style={{ color: "#7c3aed" }} />;
    }

    return <FileText className={iconClass} style={{ color: "#0891b2" }} />;
  };

  /* ========================================= */
  /* RENDER */
  /* ========================================= */

  return (
    <>
      <section className="w-full min-w-0 space-y-4 2xl:space-y-6">
        {/* ========================================= */}
        {/* ENCABEZADO */}
        {/* ========================================= */}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h2
              style={{ color: "#0f172a" }}
              className="text-xl lg:text-2xl 2xl:text-3xl font-bold tracking-tight"
            >
              Materiales
            </h2>

            <p
              style={{ color: "#64748b" }}
              className="text-xs lg:text-sm 2xl:text-base mt-1"
            >
              Administrá los materiales y su visibilidad dentro de esta clase.
            </p>
          </div>

          <Link
            href={`/admin/classrooms/${classroomId}/materials/new`}
            style={{
              backgroundColor: "#0891b2",
              color: "#ffffff",
            }}
            className="
              min-h-10
              2xl:min-h-12
              px-3.5 2xl:px-5
              py-2.5
              rounded-xl
              inline-flex
              items-center
              justify-center
              gap-2
              text-xs lg:text-sm
              2xl:text-base
              font-semibold
              hover:opacity-90
              transition
              shadow-sm
            "
          >
            <Upload className="w-4 h-4 2xl:w-5 2xl:h-5" />
            Subir material
          </Link>
        </div>

        {/* ========================================= */}
        {/* RESUMEN DE MATERIALES */}
        {/* ========================================= */}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 lg:gap-3 2xl:gap-5">
          {/* TOTAL */}

          <MaterialStat
            title="Total de materiales"
            value={materials.length}
            icon={<Layers size={20} />}
            background="#ffffff"
            iconBackground="#eff6ff"
            iconColor="#2563eb"
            borderColor="#dbe3ed"
          />

          {/* PUBLICADOS */}

          <MaterialStat
            title="Publicados"
            value={publishedCount}
            icon={<Eye size={20} />}
            background="#f0fdf4"
            iconBackground="#dcfce7"
            iconColor="#15803d"
            borderColor="#bbf7d0"
          />

          {/* OCULTOS */}

          <MaterialStat
            title="Ocultos"
            value={hiddenCount}
            icon={<EyeOff size={20} />}
            background="#f8fafc"
            iconBackground="#e2e8f0"
            iconColor="#475569"
            borderColor="#cbd5e1"
          />
        </div>

        {/* ========================================= */}
        {/* ESTADOS DESCONOCIDOS */}
        {/* ========================================= */}

        {unknownCount > 0 && (
          <div
            style={{
              backgroundColor: "#fffbeb",
              borderColor: "#fde68a",
              color: "#92400e",
            }}
            className="
              flex
              items-start
              gap-2
              border
              rounded-xl
              px-3
              py-2.5
              text-xs
              2xl:text-sm
            "
          >
            <AlertCircle size={16} className="shrink-0 mt-0.5" />

            <span>
              Hay {unknownCount}{" "}
              {unknownCount === 1
                ? "material cuya visibilidad no pudo determinarse."
                : "materiales cuya visibilidad no pudo determinarse."}
            </span>
          </div>
        )}

        {/* ========================================= */}
        {/* LISTADO DE MATERIALES */}
        {/* ========================================= */}

        {materials.length === 0 ? (
          <div
            style={{
              backgroundColor: "#ffffff",
              borderColor: "#e2e8f0",
            }}
            className="
              rounded-2xl
              2xl:rounded-3xl
              border
              p-8
              lg:p-10
              2xl:p-16
              text-center
              shadow-sm
            "
          >
            <div
              style={{
                backgroundColor: "#f1f5f9",
                color: "#94a3b8",
              }}
              className="
                w-14 h-14
                2xl:w-20 2xl:h-20
                rounded-2xl
                flex
                items-center
                justify-center
                mx-auto
              "
            >
              <BookOpen className="w-7 h-7 2xl:w-10 2xl:h-10" />
            </div>

            <h3
              style={{ color: "#1e293b" }}
              className="mt-4 text-lg 2xl:text-2xl font-bold"
            >
              No hay materiales cargados
            </h3>

            <p style={{ color: "#64748b" }} className="mt-2 text-sm">
              Todavía no se cargaron materiales para esta clase.
            </p>

            <Link
              href={`/admin/classrooms/${classroomId}/materials/new`}
              style={{
                backgroundColor: "#0891b2",
                color: "#ffffff",
              }}
              className="
                mt-5
                inline-flex
                items-center
                justify-center
                gap-2
                min-h-10
                px-4
                py-2
                rounded-xl
                text-sm
                font-semibold
                hover:opacity-90
                transition
              "
            >
              <Upload size={16} />
              Subir primer material
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 lg:gap-4 2xl:gap-6 items-stretch">
            {materials.map((material) => {
              const isPublished = material.is_published === true;

              const isHidden = material.is_published === false;

              const isUnknown = typeof material.is_published !== "boolean";

              return (
                <article
                  key={material.id}
                  style={{
                    backgroundColor: isHidden ? "#f8fafc" : "#ffffff",

                    borderColor: isHidden
                      ? "#94a3b8"
                      : isUnknown
                        ? "#fde68a"
                        : "#e2e8f0",

                    borderStyle: isHidden ? "dashed" : "solid",
                  }}
                  className="
                    flex
                    flex-col
                    h-full
                    w-full
                    min-w-0
                    rounded-2xl
                    2xl:rounded-[24px]
                    overflow-hidden
                    border
                    shadow-sm
                    hover:shadow-md
                    transition-all
                    duration-200
                  "
                >
                  {/* ========================================= */}
                  {/* BARRA SUPERIOR DE ESTADO */}
                  {/* ========================================= */}

                  <div
                    style={{
                      backgroundColor: isPublished
                        ? "#16a34a"
                        : isHidden
                          ? "#94a3b8"
                          : "#d97706",
                      height: 4,
                    }}
                    className="w-full shrink-0"
                  />

                  {/* ========================================= */}
                  {/* CONTENIDO */}
                  {/* ========================================= */}

                  <div className="flex-1 min-w-0 p-3.5 lg:p-4 2xl:p-6">
                    {/* ENCABEZADO DE LA TARJETA */}

                    <div className="flex items-start gap-3 2xl:gap-4">
                      <div
                        style={{
                          backgroundColor: isHidden ? "#e2e8f0" : "#f1f5f9",
                          borderColor: "#e2e8f0",
                        }}
                        className="
                          w-11 h-11
                          lg:w-12 lg:h-12
                          2xl:w-16 2xl:h-16
                          rounded-xl
                          2xl:rounded-2xl
                          border
                          flex
                          items-center
                          justify-center
                          shrink-0
                        "
                      >
                        {getMaterialIcon(material)}
                      </div>

                      <div className="flex-1 min-w-0">
                        {/* ESTADO DE PUBLICACIÓN */}

                        <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                          <MaterialStatus published={material.is_published} />
                        </div>

                        {/* TÍTULO */}

                        <h3
                          style={{ color: "#0f172a" }}
                          className="
                            text-base
                            lg:text-lg
                            2xl:text-2xl
                            font-bold
                            leading-snug
                            [overflow-wrap:anywhere]
                          "
                        >
                          {material.titulo}
                        </h3>

                        {/* FECHA DE CARGA */}

                        <p
                          style={{ color: "#64748b" }}
                          className="text-[11px] lg:text-xs 2xl:text-sm mt-1"
                        >
                          Cargado el{" "}
                          {new Date(material.created_at).toLocaleDateString(
                            "es-AR",
                          )}
                        </p>
                      </div>
                    </div>

                    {/* ========================================= */}
                    {/* CATEGORÍAS */}
                    {/* ========================================= */}

                    <div className="flex flex-wrap items-center gap-1.5 2xl:gap-2 mt-3 2xl:mt-4">
                      {/* CATEGORÍA PRINCIPAL */}

                      <span
                        style={{
                          backgroundColor: "#eff6ff",
                          color: "#1d4ed8",
                          borderColor: "#dbeafe",
                        }}
                        className="
                          inline-flex
                          items-center
                          px-2.5
                          py-1
                          rounded-lg
                          border
                          text-[10px]
                          lg:text-xs
                          font-semibold
                          [overflow-wrap:anywhere]
                        "
                      >
                        {material.material_category
                          ? categoryLabels[material.material_category] ||
                            material.material_category
                          : "Sin categoría"}
                      </span>

                      {/* SUBCATEGORÍA */}

                      {material.sub_category && (
                        <span
                          style={{
                            backgroundColor: "#ecfeff",
                            color: "#0e7490",
                            borderColor: "#cffafe",
                          }}
                          className="
                            inline-flex
                            items-center
                            px-2.5
                            py-1
                            rounded-lg
                            border
                            text-[10px]
                            lg:text-xs
                            font-semibold
                            capitalize
                            [overflow-wrap:anywhere]
                          "
                        >
                          {subCategoryLabels[material.sub_category] ||
                            material.sub_category}
                        </span>
                      )}

                      {/* TIPO DE MATERIAL */}

                      <span
                        style={
                          material.tipo === "link"
                            ? {
                                backgroundColor: "#f0fdf4",
                                color: "#15803d",
                                borderColor: "#bbf7d0",
                              }
                            : material.tipo === "text"
                              ? {
                                  backgroundColor: "#fff7ed",
                                  color: "#c2410c",
                                  borderColor: "#fed7aa",
                                }
                              : {
                                  backgroundColor: "#f5f3ff",
                                  color: "#6d28d9",
                                  borderColor: "#ddd6fe",
                                }
                        }
                        className="
                          inline-flex
                          items-center
                          px-2.5
                          py-1
                          rounded-lg
                          border
                          text-[10px]
                          lg:text-xs
                          font-semibold
                        "
                      >
                        {material.tipo === "link"
                          ? "Enlace"
                          : material.tipo === "text"
                            ? "Texto"
                            : "Archivo"}
                      </span>
                    </div>

                    {/* ========================================= */}
                    {/* DESCRIPCIÓN */}
                    {/* ========================================= */}

                    <div className="mt-3 2xl:mt-5">
                      {material.descripcion ? (
                        <p
                          style={{ color: "#475569" }}
                          className="
                            leading-relaxed
                            text-xs
                            lg:text-sm
                            2xl:text-base
                            whitespace-pre-wrap
                            [overflow-wrap:anywhere]
                          "
                        >
                          {material.descripcion}
                        </p>
                      ) : (
                        <p
                          style={{ color: "#64748b" }}
                          className="text-xs lg:text-sm italic"
                        >
                          Sin descripción
                        </p>
                      )}
                    </div>

                    {/* ========================================= */}
                    {/* INFORMACIÓN DE MATERIAL OCULTO */}
                    {/* ========================================= */}

                    {isHidden && (
                      <div
                        style={{
                          backgroundColor: "#f1f5f9",
                          borderColor: "#cbd5e1",
                          color: "#475569",
                        }}
                        className="
                          mt-3
                          2xl:mt-5
                          flex
                          items-start
                          gap-2
                          border
                          rounded-lg
                          px-2.5
                          py-2
                          text-[11px]
                          lg:text-xs
                          leading-relaxed
                        "
                      >
                        <EyeOff size={14} className="shrink-0 mt-0.5" />

                        <span>
                          Este material está oculto para los estudiantes.
                        </span>
                      </div>
                    )}

                    {/* ========================================= */}
                    {/* ESTADO DESCONOCIDO */}
                    {/* ========================================= */}

                    {isUnknown && (
                      <div
                        style={{
                          backgroundColor: "#fffbeb",
                          borderColor: "#fde68a",
                          color: "#92400e",
                        }}
                        className="
                          mt-3
                          flex
                          items-start
                          gap-2
                          rounded-lg
                          border
                          px-2.5
                          py-2
                          text-xs
                          leading-relaxed
                        "
                      >
                        <AlertCircle size={14} className="shrink-0 mt-0.5" />

                        <span>
                          No se pudo determinar la visibilidad de este material.
                        </span>
                      </div>
                    )}
                  </div>

                  {/* ========================================= */}
                  {/* ACCIONES */}
                  {/* ========================================= */}

                  <div
                    style={{
                      backgroundColor: isHidden ? "#f1f5f9" : "#f8fafc",
                      borderColor: "#e2e8f0",
                    }}
                    className="
                      mt-auto
                      shrink-0
                      border-t
                      p-3.5
                      lg:p-4
                      2xl:p-6
                    "
                  >
                    <div className="flex flex-wrap items-center gap-2 2xl:gap-3">
                      {/* ========================================= */}
                      {/* ARCHIVOS */}
                      {/* ========================================= */}

                      {material.tipo === "file" && material.archivo_url && (
                        <>
                          <a
                            href={material.archivo_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              backgroundColor: "#0891b2",
                              color: "#ffffff",
                            }}
                            className="
                                min-h-9
                                2xl:min-h-11
                                px-3
                                2xl:px-4
                                py-2
                                rounded-lg
                                2xl:rounded-xl
                                inline-flex
                                items-center
                                justify-center
                                gap-1.5
                                text-xs
                                2xl:text-sm
                                font-semibold
                                hover:opacity-90
                                transition
                              "
                          >
                            <Eye className="w-4 h-4 2xl:w-5 2xl:h-5" />
                            Ver material
                          </a>

                          <a
                            href={material.archivo_url}
                            download
                            style={{
                              backgroundColor: "#ffffff",
                              color: "#475569",
                              borderColor: "#cbd5e1",
                            }}
                            className="
                                min-h-9
                                2xl:min-h-11
                                px-3
                                2xl:px-4
                                py-2
                                rounded-lg
                                2xl:rounded-xl
                                border
                                inline-flex
                                items-center
                                justify-center
                                gap-1.5
                                text-xs
                                2xl:text-sm
                                font-semibold
                                hover:opacity-80
                                transition
                              "
                          >
                            <Download className="w-4 h-4 2xl:w-5 2xl:h-5" />
                            Descargar
                          </a>
                        </>
                      )}

                      {/* ========================================= */}
                      {/* ENLACES */}
                      {/* ========================================= */}

                      {material.tipo === "link" && material.url && (
                        <a
                          href={material.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            backgroundColor: "#2563eb",
                            color: "#ffffff",
                          }}
                          className="
                              min-h-9
                              2xl:min-h-11
                              px-3
                              2xl:px-4
                              py-2
                              rounded-lg
                              2xl:rounded-xl
                              inline-flex
                              items-center
                              justify-center
                              gap-1.5
                              text-xs
                              2xl:text-sm
                              font-semibold
                              hover:opacity-90
                              transition
                            "
                        >
                          <LinkIcon className="w-4 h-4 2xl:w-5 2xl:h-5" />
                          Abrir enlace
                        </a>
                      )}

                      {/* ========================================= */}
                      {/* MATERIAL DE LECTURA */}
                      {/* ========================================= */}

                      {material.tipo === "text" && (
                        <div
                          style={{
                            backgroundColor: "#f5f3ff",
                            color: "#6d28d9",
                            borderColor: "#ddd6fe",
                          }}
                          className="
                            min-h-9
                            2xl:min-h-11
                            px-3
                            2xl:px-4
                            py-2
                            rounded-lg
                            2xl:rounded-xl
                            border
                            inline-flex
                            items-center
                            justify-center
                            gap-1.5
                            text-xs
                            2xl:text-sm
                            font-medium
                          "
                        >
                          <BookOpen className="w-4 h-4 2xl:w-5 2xl:h-5" />
                          Material de lectura
                        </div>
                      )}

                      {/* ========================================= */}
                      {/* EDITAR Y ELIMINAR */}
                      {/* ========================================= */}

                      <div className="flex items-center gap-2 ml-auto">
                        {/* EDITAR */}

                        <button
                          type="button"
                          onClick={() => setEditingMaterial(material)}
                          title="Editar material"
                          aria-label="Editar material"
                          style={{
                            backgroundColor: "#eff6ff",
                            color: "#2563eb",
                            borderColor: "#bfdbfe",
                          }}
                          className="
                            w-9 h-9
                            2xl:w-11 2xl:h-11
                            rounded-lg
                            2xl:rounded-xl
                            border
                            flex
                            items-center
                            justify-center
                            hover:opacity-75
                            transition
                            cursor-pointer
                          "
                        >
                          <Pencil className="w-4 h-4 2xl:w-5 2xl:h-5" />
                        </button>

                        {/* ELIMINAR */}

                        <button
                          type="button"
                          onClick={() => handleDelete(material.id)}
                          title="Eliminar material"
                          aria-label="Eliminar material"
                          style={{
                            backgroundColor: "#fef2f2",
                            color: "#dc2626",
                            borderColor: "#fecaca",
                          }}
                          className="
                            w-9 h-9
                            2xl:w-11 2xl:h-11
                            rounded-lg
                            2xl:rounded-xl
                            border
                            flex
                            items-center
                            justify-center
                            hover:opacity-75
                            transition
                            cursor-pointer
                          "
                        >
                          <Trash2 className="w-4 h-4 2xl:w-5 2xl:h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* ========================================= */}
      {/* MODAL DE EDICIÓN */}
      {/* ========================================= */}

      {editingMaterial && (
        <EditMaterialModal
          material={editingMaterial}
          onClose={() => setEditingMaterial(null)}
          onUpdated={handleMaterialUpdated}
        />
      )}
    </>
  );
}

/* ========================================= */
/* ESTADO DEL MATERIAL */
/* ========================================= */

function MaterialStatus({
  published,
}: {
  published: boolean | null | undefined;
}) {
  const isPublished = published === true;
  const isHidden = published === false;

  const colors = isPublished
    ? {
        backgroundColor: "#dcfce7",
        color: "#166534",
        borderColor: "#bbf7d0",
      }
    : isHidden
      ? {
          backgroundColor: "#e2e8f0",
          color: "#334155",
          borderColor: "#cbd5e1",
        }
      : {
          backgroundColor: "#fffbeb",
          color: "#92400e",
          borderColor: "#fde68a",
        };

  return (
    <span
      style={colors}
      className="
        inline-flex
        items-center
        justify-center
        gap-1.5
        rounded-full
        border
        px-2.5
        py-1
        text-[10px]
        lg:text-xs
        font-semibold
        leading-none
      "
    >
      {isPublished ? (
        <Eye size={13} />
      ) : isHidden ? (
        <EyeOff size={13} />
      ) : (
        <AlertCircle size={13} />
      )}

      {isPublished ? "Publicado" : isHidden ? "Oculto" : "Estado desconocido"}
    </span>
  );
}

/* ========================================= */
/* TARJETA ESTADÍSTICA */
/* ========================================= */

function MaterialStat({
  title,
  value,
  icon,
  background,
  iconBackground,
  iconColor,
  borderColor,
}: {
  title: string;
  value: number;
  icon: ReactNode;
  background: string;
  iconBackground: string;
  iconColor: string;
  borderColor: string;
}) {
  return (
    <div
      style={{
        backgroundColor: background,
        borderColor,
      }}
      className="
        flex
        items-center
        gap-3
        min-w-0
        border
        rounded-xl
        2xl:rounded-2xl
        p-3
        2xl:p-5
        shadow-sm
      "
    >
      <div
        style={{
          backgroundColor: iconBackground,
          color: iconColor,
        }}
        className="
          w-10 h-10
          2xl:w-12 2xl:h-12
          rounded-xl
          flex
          items-center
          justify-center
          shrink-0
        "
      >
        {icon}
      </div>

      <div className="min-w-0">
        <p
          style={{ color: "#475569" }}
          className="text-xs 2xl:text-sm font-medium"
        >
          {title}
        </p>

        <p
          style={{ color: "#0f172a" }}
          className="
            mt-0.5
            text-xl
            2xl:text-3xl
            font-bold
            leading-tight
          "
        >
          {value}
        </p>
      </div>
    </div>
  );
}
