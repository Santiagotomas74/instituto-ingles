import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { query } from "@/lib/db";
import { verifyAuthToken } from "@/lib/auth";

/*
====================================================
OBTENER AUTENTICACIÓN DEL PROFESOR
====================================================
*/

async function getTeacherAuth() {
  const cookieStore = await cookies();

  const token = cookieStore.get("auth_token")?.value;

  if (!token) {
    return null;
  }

  const auth = await verifyAuthToken(token);

  if (!auth || auth.role !== "teacher") {
    return null;
  }

  return auth;
}

/*
====================================================
GET
OBTENER BOLETÍN ACTUAL

GET /api/teacher/boletines?id=ID
====================================================
*/

export async function GET(request: Request) {
  try {
    /*
    =====================================
    AUTENTICACIÓN
    =====================================
    */

    const auth = await getTeacherAuth();

    if (!auth) {
      return NextResponse.json(
        {
          success: false,
          message: "No autorizado",
        },
        {
          status: 403,
        },
      );
    }

    const teacherId = auth.userId;

    /*
    =====================================
    OBTENER ID DEL BOLETÍN
    =====================================
    */

    const { searchParams } = new URL(request.url);

    const boletinId = searchParams.get("id");

    if (!boletinId) {
      return NextResponse.json(
        {
          success: false,
          message: "El ID del boletín es obligatorio",
        },
        {
          status: 400,
        },
      );
    }

    /*
    =====================================
    BUSCAR BOLETÍN
    =====================================
    */

    const result = await query(
      `
      SELECT
        b.*
      FROM boletines b
      WHERE b.id = $1
        AND b.teacher_id = $2
      LIMIT 1
      `,
      [boletinId, teacherId],
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Boletín no encontrado o no autorizado",
        },
        {
          status: 404,
        },
      );
    }

    return NextResponse.json({
      success: true,
      boletin: result.rows[0],
    });
  } catch (error) {
    console.error("Error obteniendo boletín:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Error obteniendo boletín",
      },
      {
        status: 500,
      },
    );
  }
}

/*
====================================================
POST
CREAR BOLETÍN

POST /api/teacher/boletines
====================================================
*/

/*
====================================================
POST
CREAR BOLETÍN

POST /api/teacher/boletines
====================================================
*/

export async function POST(request: Request) {
  try {
    /*
    ====================================================
    AUTENTICACIÓN
    ====================================================
    */

    const auth = await getTeacherAuth();

    if (!auth) {
      return NextResponse.json(
        {
          success: false,
          message: "No autorizado",
        },
        { status: 403 },
      );
    }

    const teacherId = auth.userId;

    /*
    ====================================================
    BODY
    ====================================================
    */

    const body = await request.json();

    const {
      student_id,
      dni,
      classroom,

      anio,
      nivel,
      es_mayor_edad,

      nota_1,
      nota_2,
      nota_3,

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

      aclaracion_padre,
      aclaracion_estudiante,
    } = body;

    /*
    ====================================================
    VALIDACIONES
    ====================================================
    */

    if (!student_id) {
      return NextResponse.json(
        {
          success: false,
          message: "El estudiante es obligatorio",
        },
        { status: 400 },
      );
    }

    if (!dni) {
      return NextResponse.json(
        {
          success: false,
          message: "El DNI del estudiante es obligatorio",
        },
        { status: 400 },
      );
    }

    if (!classroom || typeof classroom !== "string" || !classroom.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "El aula es obligatoria",
        },
        { status: 400 },
      );
    }

    /*
    ====================================================
    BUSCAR ALUMNO
    ====================================================
    */

    const studentResult = await query(
      `
      SELECT
        id,
        dni,
        nombre,
        apellido,
        nivel
      FROM students
      WHERE id = $1
        AND dni = $2
      LIMIT 1
      `,
      [student_id, Number(dni)],
    );

    if (studentResult.rows.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "El estudiante no existe o el DNI no coincide",
        },
        { status: 404 },
      );
    }

    const student = studentResult.rows[0];

    const estudianteNombre = student.nombre;
    const estudianteApellido = student.apellido;
    const estudianteDni = Number(student.dni);

    /*
    ====================================================
    VERIFICAR AULA DEL ALUMNO Y PROFESOR
    ====================================================

    Comprobamos que:
    - El aula exista.
    - Pertenezca al profesor autenticado.
    - El alumno esté inscripto en esa aula.

    Además, recuperamos el nombre real del aula
    desde la base de datos.
    */

    const classroomResult = await query(
      `
      SELECT
        c.id,
        c.nombre
      FROM classrooms c
      INNER JOIN classroom_students cs
        ON cs.classroom_id = c.id
      WHERE c.nombre = $1
        AND c.profesor_id = $2
        AND cs.student_id = $3
      LIMIT 1
      `,
      [classroom.trim(), teacherId, student_id],
    );

    if (classroomResult.rows.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message:
            "El aula seleccionada no corresponde al alumno o al profesor",
        },
        { status: 403 },
      );
    }

    const classroomNombre = classroomResult.rows[0].nombre;

    /*
    ====================================================
    BUSCAR PROFESOR
    ====================================================
    */

    const teacherResult = await query(
      `
      SELECT
        id,
        nombre,
        apellido
      FROM teachers
      WHERE id = $1
      LIMIT 1
      `,
      [teacherId],
    );

    if (teacherResult.rows.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "El profesor autenticado no existe",
        },
        { status: 404 },
      );
    }

    const teacher = teacherResult.rows[0];

    const profesorNombre = teacher.nombre;
    const profesorApellido = teacher.apellido;

    /*
    ====================================================
    NIVEL
    ====================================================
    */

    const nivelFinal = nivel || student.nivel || null;

    /*
    ====================================================
    VERIFICAR BOLETÍN EXISTENTE
    ====================================================

    Permitimos que un alumno tenga varios boletines
    siempre que correspondan a aulas diferentes.

    Evitamos duplicados del mismo alumno y aula.
    */

    const existing = await query(
      `
      SELECT id
      FROM boletines
      WHERE dni = $1
        AND classroom = $2
      LIMIT 1
      `,
      [estudianteDni, classroomNombre],
    );

    if (existing.rows.length > 0) {
      return NextResponse.json(
        {
          success: false,
          message: "El alumno ya tiene un boletín creado para esta aula",
          boletinId: existing.rows[0].id,
        },
        { status: 409 },
      );
    }

    /*
    ====================================================
    NORMALIZAR NOTAS
    ====================================================
    */

    const normalizarNota = (valor: unknown): number | null => {
      if (valor === "" || valor === undefined || valor === null) {
        return null;
      }

      const numero = Number(valor);

      return Number.isFinite(numero) ? numero : null;
    };

    const nota1 = normalizarNota(nota_1);
    const nota2 = normalizarNota(nota_2);
    const nota3 = normalizarNota(nota_3);

    /*
    ====================================================
    NORMALIZAR NOTAS MOCK
    ====================================================
    */

    const mock1Written = normalizarNota(mock1_written);
    const mock1Oral = normalizarNota(mock1_oral);

    const mock2Written = normalizarNota(mock2_written);
    const mock2Oral = normalizarNota(mock2_oral);

    const mock3Written = normalizarNota(mock3_written);
    const mock3Oral = normalizarNota(mock3_oral);

    const mock4Written = normalizarNota(mock4_written);
    const mock4Oral = normalizarNota(mock4_oral);

    /*
    ====================================================
    NORMALIZAR AUSENCIAS
    ====================================================
    */

    const ausentes1 = normalizarNota(ausentes);
    const ausentes2 = normalizarNota(ausentes_2);
    const ausentes3 = normalizarNota(ausentes_3);

    /*
    ====================================================
    CALCULAR PROMEDIO DE NOTAS
    ====================================================
    */

    const notas = [nota1, nota2, nota3].filter(
      (nota): nota is number => nota !== null,
    );

    const promedio =
      notas.length > 0
        ? notas.reduce((total, nota) => total + nota, 0) / notas.length
        : null;

    /*
    ====================================================
    CALCULAR PROMEDIO DE AUSENCIAS
    ====================================================
    */

    const ausencias = [ausentes1, ausentes2, ausentes3].filter(
      (ausencia): ausencia is number => ausencia !== null,
    );

    const ausentesPromedio =
      ausencias.length > 0
        ? Math.round(
            ausencias.reduce((total, ausencia) => total + ausencia, 0) /
              ausencias.length,
          )
        : null;

    /*
    ====================================================
    CREAR BOLETÍN
    ====================================================
    */

    const result = await query(
      `
      INSERT INTO boletines (
        dni,

        estudiante_nombre,
        estudiante_apellido,

        es_mayor_edad,
        anio,
        nivel,

        profesor_nombre,
        profesor_apellido,

        nota_1,
        nota_2,
        nota_3,

        mock1_written,
        mock1_oral,
        mock2_written,
        mock2_oral,
        mock3_written,
        mock3_oral,
        mock4_written,
        mock4_oral,

        promedio,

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

        aclaracion_padre,
        aclaracion_estudiante,

        student_id,
        teacher_id,

        classroom,

        created_at,
        updated_at
      )
      VALUES (
        $1, $2, $3, $4, $5, $6,
        $7, $8,
        $9, $10, $11,
        $12, $13, $14, $15,
        $16, $17, $18, $19,
        $20,
        $21, $22, $23,
        $24, $25, $26,
        $27,
        $28, $29, $30,
        $31, $32,
        $33, $34,
        $35, $36,
        $37,
        NOW(), NOW()
      )
      RETURNING *
      `,
      [
        // ALUMNO
        estudianteDni,
        estudianteNombre,
        estudianteApellido,

        es_mayor_edad ?? false,
        anio ? Number(anio) : null,
        nivelFinal,

        // PROFESOR
        profesorNombre,
        profesorApellido,

        // NOTAS
        nota1,
        nota2,
        nota3,

        // EXÁMENES MOCK
        mock1Written,
        mock1Oral,
        mock2Written,
        mock2Oral,
        mock3Written,
        mock3Oral,
        mock4Written,
        mock4Oral,

        // PROMEDIO
        promedio,

        // COMPORTAMIENTO
        behaviour_1 || null,
        behaviour_2 || null,
        behaviour_3 || null,

        // AUSENCIAS
        ausentes1,
        ausentes2,
        ausentes3,

        ausentesPromedio,

        // OBSERVACIONES
        observaciones_1 || null,
        observaciones_2 || null,
        observaciones_3 || null,

        // EVALUACIÓN FINAL
        behaviour_final || null,
        observaciones_final || null,

        // ACLARACIONES
        aclaracion_padre || null,
        aclaracion_estudiante || null,

        // RELACIONES
        student_id,
        teacherId,

        // AULA
        classroomNombre,
      ],
    );

    /*
    ====================================================
    RESPUESTA
    ====================================================
    */

    return NextResponse.json(
      {
        success: true,
        message: "Boletín creado correctamente",
        boletin: result.rows[0],
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Error creando boletín:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Error creando boletín",
      },
      { status: 500 },
    );
  }
}
