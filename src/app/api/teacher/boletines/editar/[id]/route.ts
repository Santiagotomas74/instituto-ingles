import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { query } from "@/lib/db";

/*
=====================================================
GET — Obtener boletín para editar
=====================================================
*/

export async function GET(
  request: Request,
  {
    params,
  }: {
    params: Promise<{ id: string }>;
  },
) {
  try {
    const cookieStore = await cookies();

    const teacherId = cookieStore.get("user_id")?.value;
    const role = cookieStore.get("role")?.value;

    if (!teacherId || role !== "teacher") {
      return NextResponse.json(
        {
          success: false,
          message: "No autorizado",
        },
        { status: 403 },
      );
    }

    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          message: "El ID del boletín es obligatorio",
        },
        { status: 400 },
      );
    }

    /*
    =====================================================
    OBTENER BOLETÍN
    =====================================================
    */

    const result = await query(
      `
      SELECT
        id,
        teacher_id,
        student_id,
        dni,
        estudiante_nombre,
        estudiante_apellido,
        profesor_nombre,
        profesor_apellido,

        anio,
        nivel,
        classroom,
        es_mayor_edad,

        nota_1,
        nota_2,
        nota_3,
        promedio,

        -- EXÁMENES MOCK
        mock1_written,
        mock1_oral,
        mock2_written,
        mock2_oral,
        mock3_written,
        mock3_oral,
        mock4_written,
        mock4_oral,

        behaviour_1,
        behaviour_2,
        behaviour_3,

        ausentes,
        ausentes_2,
        ausentes_3,
        ausentes_promedio,

        observaciones_1,
        observaciones_2,
        observaciones_3,

        behaviour_final,
        observaciones_final,

        created_at,
        updated_at

      FROM boletines

      WHERE id = $1
        AND teacher_id = $2

      LIMIT 1
      `,
      [id, teacherId],
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Boletín no encontrado o no autorizado",
        },
        { status: 404 },
      );
    }

    const boletin = result.rows[0];

    /*
    =====================================================
    OBTENER AULAS DEL ALUMNO CON ESTE PROFESOR
    =====================================================
    */

    const classroomsResult = await query(
      `
      SELECT
        c.id,
        c.nombre

      FROM classrooms c

      INNER JOIN classroom_students cs
        ON cs.classroom_id = c.id

      WHERE c.profesor_id = $1
        AND cs.student_id = $2

      ORDER BY c.nombre ASC
      `,
      [teacherId, boletin.student_id],
    );

    /*
    =====================================================
    RESPUESTA
    =====================================================
    */

    return NextResponse.json({
      success: true,
      boletin: {
        ...boletin,
        classrooms: classroomsResult.rows,
      },
    });
  } catch (error) {
    console.error("Error obteniendo boletín:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Error obteniendo boletín",
      },
      { status: 500 },
    );
  }
}

/*
=====================================================
PATCH — Actualizar boletín
=====================================================
*/

type Params = {
  params: Promise<{
    id: string;
  }>;
};

export async function PATCH(request: Request, { params }: Params) {
  try {
    const cookieStore = await cookies();

    const teacherId = cookieStore.get("user_id")?.value;
    const role = cookieStore.get("role")?.value;

    if (!teacherId || role !== "teacher") {
      return NextResponse.json(
        {
          success: false,
          message: "No autorizado",
        },
        { status: 403 },
      );
    }

    const { id: boletinId } = await params;

    if (!boletinId) {
      return NextResponse.json(
        {
          success: false,
          message: "El ID del boletín es obligatorio",
        },
        { status: 400 },
      );
    }

    const body = await request.json();

    const {
      anio,
      nivel,
      classroom,
      es_mayor_edad,

      nota_1,
      nota_2,
      nota_3,
      promedio,

      // EXÁMENES MOCK
      mock1_written,
      mock1_oral,
      mock2_written,
      mock2_oral,
      mock3_written,
      mock3_oral,
      mock4_written,
      mock4_oral,

      behaviour_1,
      behaviour_2,
      behaviour_3,

      ausentes,
      ausentes_2,
      ausentes_3,

      observaciones_1,
      observaciones_2,
      observaciones_3,

      behaviour_final,
      observaciones_final,
    } = body;

    /*
    =====================================
    VALIDAR PROPIEDAD
    =====================================
    */

    const boletinResult = await query(
      `
    SELECT id, dni, classroom
FROM boletines
WHERE id = $1
  AND teacher_id = $2
LIMIT 1
      `,
      [boletinId, teacherId],
    );

    if (boletinResult.rows.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Boletín no encontrado o no autorizado",
        },
        { status: 404 },
      );
    }

    /*
    =====================================
    VALIDAR AULA
    =====================================
    */

    if (typeof classroom !== "string" || !classroom.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "El aula es obligatoria",
        },
        { status: 400 },
      );
    }

    const classroomNombre = classroom.trim();
    /*
=====================================
VALIDAR AULA DUPLICADA
=====================================
*/

    const duplicateResult = await query(
      `
  SELECT id
  FROM boletines
  WHERE dni = $1
    AND classroom = $2
    AND id <> $3
  LIMIT 1
  `,
      [boletinResult.rows[0].dni, classroomNombre, boletinId],
    );

    if (duplicateResult.rows.length > 0) {
      return NextResponse.json(
        {
          success: false,
          message: "El alumno ya tiene un boletín creado para esta aula",
        },
        { status: 409 },
      );
    }

    /*
    =====================================
    ACTUALIZAR
    =====================================
    */

    const result = await query(
      `
      UPDATE boletines
      SET
        anio = $1,
        nivel = $2,
        classroom = $3,
        es_mayor_edad = $4,

        nota_1 = $5,
        nota_2 = $6,
        nota_3 = $7,
        promedio = $8,

        -- EXÁMENES MOCK
        mock1_written = $9,
        mock1_oral = $10,
        mock2_written = $11,
        mock2_oral = $12,
        mock3_written = $13,
        mock3_oral = $14,
        mock4_written = $15,
        mock4_oral = $16,

        behaviour_1 = $17,
        behaviour_2 = $18,
        behaviour_3 = $19,

        ausentes = $20,
        ausentes_2 = $21,
        ausentes_3 = $22,

        observaciones_1 = $23,
        observaciones_2 = $24,
        observaciones_3 = $25,

        behaviour_final = $26,
        observaciones_final = $27,

        updated_at = NOW()

      WHERE id = $28
        AND teacher_id = $29

      RETURNING *
      `,
      [
        anio,
        nivel,
        classroomNombre,
        es_mayor_edad,

        nota_1,
        nota_2,
        nota_3,
        promedio,

        mock1_written,
        mock1_oral,
        mock2_written,
        mock2_oral,
        mock3_written,
        mock3_oral,
        mock4_written,
        mock4_oral,

        behaviour_1,
        behaviour_2,
        behaviour_3,

        ausentes,
        ausentes_2,
        ausentes_3,

        observaciones_1,
        observaciones_2,
        observaciones_3,

        behaviour_final,
        observaciones_final,

        boletinId,
        teacherId,
      ],
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "No se pudo actualizar el boletín",
        },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Boletín actualizado correctamente",
      boletin: result.rows[0],
    });
  } catch (error) {
    console.error("Error actualizando boletín:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Error actualizando boletín",
      },
      { status: 500 },
    );
  }
}
