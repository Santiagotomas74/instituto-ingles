"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Trash2, AlertTriangle } from "lucide-react";
import Link from "next/link";

type Teacher = {
  id: string;
  nombre: string;
  apellido: string;
};

type Props = {
  classroom: any;
  teachers: Teacher[];
};

export default function EditClassroomForm({ classroom, teachers }: Props) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [loadingDelete, setLoadingDelete] = useState(false);

  const [formData, setFormData] = useState({
    nombre: classroom.nombre,
    nivel: classroom.nivel,
    modalidad: classroom.modalidad,
    horario: classroom.horario,
    profesor_id: classroom.profesor_id,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await fetch(`/api/admin/classrooms/${classroom.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          profesor_id:
            formData.profesor_id === "" || formData.profesor_id === "null"
              ? null
              : formData.profesor_id,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        alert(data.message || "No se pudieron guardar los cambios.");
        return;
      }

      router.push("/admin/classrooms");
      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Ocurrió un error al guardar los cambios.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      `¿Deseas eliminar permanentemente la clase "${classroom.nombre}" y todo su contenido?\n\nEsta acción no se puede deshacer.`,
    );

    if (!confirmed) return;

    try {
      setLoadingDelete(true);

      const res = await fetch(`/api/admin/classrooms/${classroom.id}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        alert(data.message || "No se pudo eliminar la clase.");
        return;
      }

      alert("La clase fue eliminada correctamente.");

      router.push("/admin/classrooms");
      router.refresh();
    } catch (error) {
      console.error(error);

      alert("Ocurrió un error al eliminar la clase.");
    } finally {
      setLoadingDelete(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 p-6 md:p-10">
      <div className="max-w-3xl mx-auto">
        {/* TOP */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-slate-500">Administración</p>

            <h1 className="text-4xl font-bold text-slate-900 mt-2">
              Edit Classroom
            </h1>
          </div>

          <Link
            href="/admin/classrooms"
            className="
              h-12
              px-5
              rounded-2xl
              bg-blue-500
              hover:bg-blue-600
              transition
              text-white
              font-medium
              flex
              items-center
              gap-2
              shadow-sm
            "
          >
            <ArrowLeft className="w-4 h-4" />
            Volver
          </Link>
        </div>

        {/* CARD */}
        <div
          className="
            bg-white
            rounded-[32px]
            shadow-xl
            border
            border-slate-200
            p-8
          "
        >
          <p className="text-slate-500 mt-1">
            Modificá la información del classroom.
          </p>

          <form onSubmit={handleSubmit} className="mt-10 space-y-6">
            {/* Nombre */}
            <div>
              <label className="block mb-2 font-medium text-slate-700">
                Nombre
              </label>

              <input
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                required
                className="
                  w-full
                  h-14
                  px-5
                  rounded-2xl
                  border
                  border-slate-200
                  text-gray-700
                  outline-none
                  focus:ring-2
                  focus:ring-blue-500
                "
              />
            </div>

            {/* Nivel */}
            <div>
              <label className="block mb-2 font-medium text-slate-700">
                Nivel
              </label>

              <input
                type="text"
                name="nivel"
                value={formData.nivel}
                onChange={handleChange}
                required
                className="
                  w-full
                  h-14
                  px-5
                  rounded-2xl
                  border
                  border-slate-200
                  text-gray-700
                  outline-none
                  focus:ring-2
                  focus:ring-blue-500
                "
              />
            </div>

            {/* Modalidad */}
            <div>
              <label className="block mb-2 font-medium text-slate-700">
                Modalidad
              </label>

              <select
                name="modalidad"
                value={formData.modalidad}
                onChange={handleChange}
                className="
                  w-full
                  h-14
                  px-5
                  rounded-2xl
                  border
                  border-slate-200
                  text-gray-700
                  outline-none
                  focus:ring-2
                  focus:ring-blue-500
                "
              >
                <option value="Presencial">Presencial</option>

                <option value="Virtual">Virtual</option>

                <option value="Híbrido">Híbrido</option>
              </select>
            </div>

            {/* Horario */}
            <div>
              <label className="block mb-2 font-medium text-slate-700">
                Horario
              </label>

              <input
                type="text"
                name="horario"
                value={formData.horario}
                onChange={handleChange}
                required
                className="
                  w-full
                  h-14
                  px-5
                  rounded-2xl
                  border
                  border-slate-200
                  text-gray-700
                  outline-none
                  focus:ring-2
                  focus:ring-blue-500
                "
              />
            </div>

            {/* Profesor */}
            <div>
              <label className="block mb-2 font-medium text-slate-700">
                Profesor
              </label>

              <select
                name="profesor_id"
                value={formData.profesor_id}
                onChange={handleChange}
                className="
                  w-full
                  h-14
                  px-5
                  rounded-2xl
                  border
                  border-slate-200
                  text-gray-700
                  outline-none
                  focus:ring-2
                  focus:ring-blue-500
                "
              >
                <option value="">Seleccionar profesor</option>

                {teachers.map((teacher) => (
                  <option key={teacher.id} value={teacher.id}>
                    {teacher.nombre} {teacher.apellido}
                  </option>
                ))}

                <option value="null">Sin profesor</option>
              </select>
            </div>

            {/* GUARDAR */}
            <button
              type="submit"
              disabled={loading || loadingDelete}
              className="
                w-full
                h-14
                rounded-2xl
                bg-blue-600
                hover:bg-blue-700
                disabled:opacity-50
                disabled:cursor-not-allowed
                transition
                text-white
                font-semibold
              "
            >
              {loading ? "Guardando..." : "Guardar cambios"}
            </button>
          </form>

          {/* ZONA DE PELIGRO */}
          <div className="mt-10 pt-8 border-t border-slate-200">
            <div
              className="
                rounded-2xl
                border
                border-red-200
                bg-red-50
                p-5
                sm:p-6
              "
            >
              <div className="flex items-start gap-4">
                <div
                  className="
                    flex
                    w-11
                    h-11
                    shrink-0
                    items-center
                    justify-center
                    rounded-xl
                    bg-red-100
                  "
                >
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                </div>

                <div className="flex-1">
                  <h3 className="font-bold text-black">Eliminar classroom</h3>

                  <p className="mt-1 text-sm leading-relaxed text-red-700">
                    Esta acción eliminará permanentemente la clase y todo el
                    contenido relacionado. No podrá deshacerse.
                  </p>

                  <button
                    type="button"
                    disabled={loading || loadingDelete}
                    onClick={handleDelete}
                    className="
                      mt-5
                      flex
                      w-full
                      sm:w-auto
                      items-center
                      justify-center
                      gap-2
                      h-12
                      px-5
                      rounded-xl
                      bg-red-600
                      hover:bg-red-700
                      active:bg-red-800
                      disabled:opacity-50
                      disabled:cursor-not-allowed
                      text-white
                      font-semibold
                      transition
                    "
                  >
                    <Trash2 size={18} />

                    {loadingDelete
                      ? "Eliminando classroom..."
                      : "Eliminar permanentemente"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
