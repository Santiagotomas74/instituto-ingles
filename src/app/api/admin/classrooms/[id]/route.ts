import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

import { query } from "@/lib/db";

type Params = {
  params: Promise<{
    id: string;
  }>;
};

/*
=====================================
GET CLASSROOM
=====================================
*/

export async function GET(req: NextRequest, { params }: Params) {
  try {
    const { id } = await params;

    const result = await query(
      `
      SELECT
        c.*,
        t.nombre AS profesor_nombre,
        t.apellido AS profesor_apellido,
        CONCAT(t.nombre, ' ', t.apellido) AS profesor
      FROM classrooms c
      LEFT JOIN teachers t
        ON t.id = c.profesor_id
      WHERE c.id = $1
      `,
      [id],
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Classroom no encontrada",
        },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      classroom: result.rows[0],
    });
  } catch (error) {
    console.error("Error obteniendo classroom:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Error interno",
      },
      { status: 500 },
    );
  }
}

/*
=====================================
UPDATE CLASSROOM
=====================================
*/

export async function PUT(req: NextRequest, { params }: Params) {
  try {
    const { id } = await params;

    const body = await req.json();

    const { nombre, nivel, modalidad, horario, profesor_id } = body;

    const profesorId =
      profesor_id === "" || profesor_id === "null" ? null : profesor_id;

    const result = await query(
      `
      UPDATE classrooms
      SET
        nombre = $1,
        nivel = $2,
        modalidad = $3,
        horario = $4,
        profesor_id = $5
      WHERE id = $6
      RETURNING *
      `,
      [nombre, nivel, modalidad, horario, profesorId, id],
    );

    if (result.rowCount === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Classroom no encontrada",
        },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Classroom actualizada correctamente",
      classroom: result.rows[0],
    });
  } catch (error) {
    console.error("Error actualizando classroom:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Error interno",
      },
      { status: 500 },
    );
  }
}

/*
=====================================
DELETE CLASSROOM
=====================================
*/

export async function DELETE(req: NextRequest, { params }: Params) {
  try {
    const { id } = await params;

    /*
    =====================================
    AUTENTICACIÓN
    =====================================
    */

    const cookieStore = await cookies();

    const userId = cookieStore.get("user_id")?.value;

    if (!userId) {
      return NextResponse.json(
        {
          success: false,
          message: "No autenticado",
        },
        {
          status: 401,
        },
      );
    }

    /*
    =====================================
    VERIFICAR QUE EXISTE EL CLASSROOM
    =====================================
    */

    const classroomResult = await query(
      `
      SELECT id
      FROM classrooms
      WHERE id = $1
      `,
      [id],
    );

    if (classroomResult.rowCount === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "El classroom no existe",
        },
        {
          status: 404,
        },
      );
    }

    /*
    =====================================
    1. ELIMINAR RESPUESTAS DE PREGUNTAS
    =====================================

    Primero eliminamos las respuestas porque
    dependen de las preguntas.
    */

    await query(
      `
  DELETE FROM classroom_question_answers
  WHERE question_id IN (
    SELECT id
    FROM classroom_questions
    WHERE classroom_id = $1
  )
  `,
      [id],
    );

    /*
    =====================================
    2. ELIMINAR PREGUNTAS
    =====================================
    */

    await query(
      `
      DELETE FROM classroom_questions
      WHERE classroom_id = $1
      `,
      [id],
    );

    /*
    =====================================
    3. ELIMINAR ENTREGAS DE TAREAS
    =====================================

    Se eliminan primero porque dependen de
    las tareas.
    */

    await query(
      `
      DELETE FROM classroom_task_submissions
      WHERE task_id IN (
        SELECT id
        FROM classroom_tasks
        WHERE classroom_id = $1
      )
      `,
      [id],
    );

    /*
    =====================================
    4. ELIMINAR TAREAS
    =====================================
    */

    await query(
      `
      DELETE FROM classroom_tasks
      WHERE classroom_id = $1
      `,
      [id],
    );

    /*
    =====================================
    5. ELIMINAR ALUMNOS DEL CLASSROOM
    =====================================
    */

    await query(
      `
      DELETE FROM classroom_students
      WHERE classroom_id = $1
      `,
      [id],
    );

    /*
    =====================================
    6. ELIMINAR MATERIAL DEL CLASSROOM
    =====================================
    */

    await query(
      `
      DELETE FROM classroom_materials
      WHERE classroom_id = $1
      `,
      [id],
    );

    /*
    =====================================
    7. ELIMINAR ANUNCIOS
    =====================================
    */

    await query(
      `
      DELETE FROM classroom_announcements
      WHERE classroom_id = $1
      `,
      [id],
    );

    /*
    =====================================
    8. ELIMINAR EVENTOS / FECHAS IMPORTANTES
    =====================================
    */

    await query(
      `
      DELETE FROM classroom_events
      WHERE classroom_id = $1
      `,
      [id],
    );

    /*
    =====================================
    9. DESVINCULAR PROFESOR
    =====================================

    Esto es opcional porque el classroom
    se eliminará inmediatamente después,
    pero deja explícita la desvinculación.
    */

    await query(
      `
      UPDATE classrooms
      SET profesor_id = NULL
      WHERE id = $1
      `,
      [id],
    );

    /*
    =====================================
    10. ELIMINAR CLASSROOM
    =====================================
    */

    const deleteResult = await query(
      `
      DELETE FROM classrooms
      WHERE id = $1
      RETURNING id
      `,
      [id],
    );

    if (deleteResult.rowCount === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "No se pudo eliminar el classroom",
        },
        {
          status: 400,
        },
      );
    }

    return NextResponse.json({
      success: true,
      message: "Classroom y todo su contenido fueron eliminados correctamente",
    });
  } catch (error) {
    console.error("Error eliminando classroom:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Error al eliminar el classroom",
      },
      {
        status: 500,
      },
    );
  }
}
