import { NextResponse } from "next/server";
import { query } from "@/lib/db";

type Props = {
  params: Promise<{
    dni: string;
  }>;
};

export async function GET(request: Request, { params }: Props) {
  try {
    const { dni } = await params;

    const result = await query(
      `
        SELECT
          b.*,

          t.nombre AS teacher_nombre,
          t.apellido AS teacher_apellido,
          t.email AS teacher_email,
          t.firma_url AS teacher_firma_url,

          a.firma_url AS admin_firma_url

        FROM boletines b

        LEFT JOIN teachers t
          ON t.id = b.teacher_id

        LEFT JOIN administrators a
          ON a.id = (
            SELECT id
            FROM administrators
            ORDER BY id
            LIMIT 1
          )

        WHERE b.dni = $1
          AND b.habilitado = true

        ORDER BY b.anio DESC, b.created_at DESC
      `,
      [Number(dni)],
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Boletín no encontrado o no habilitado",
        },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      boletines: result.rows,
    });
  } catch (error) {
    console.error("ERROR API:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Error interno",
      },
      { status: 500 },
    );
  }
}
