import type { Metadata } from "next";
import { ReactNode } from "react";
import BirthdayModal from "./BirthdayModal";
import { cookies } from "next/headers";
import { query } from "@/lib/db";
import { privateMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...privateMetadata,
  title: "Campus virtual de profesores",
};

interface TeacherDashboardLayoutProps {
  children: ReactNode;
}

export default async function TeacherDashboardLayout({
  children,
}: TeacherDashboardLayoutProps) {
  const cookieStore = await cookies();

  const teacherId = cookieStore.get("user_id")?.value;

  let isBirthday = false;

  if (teacherId) {
    try {
      const result = await query(
        `
        SELECT 
          (
            EXTRACT(MONTH FROM fecha_nacimiento::DATE) = 
            EXTRACT(MONTH FROM (
              CURRENT_TIMESTAMP AT TIME ZONE 'America/Argentina/Buenos_Aires'
            ))
            AND 
            EXTRACT(DAY FROM fecha_nacimiento::DATE) = 
            EXTRACT(DAY FROM (
              CURRENT_TIMESTAMP AT TIME ZONE 'America/Argentina/Buenos_Aires'
            ))
          ) AS is_birthday
        FROM teachers
        WHERE id = $1
        LIMIT 1
        `,
        [teacherId],
      );

      if (result.rows.length > 0) {
        if (result.rows[0].is_birthday === true) {
          isBirthday = true;
        }
      }
    } catch (error) {
      console.error("Error al verificar cumpleaños del profesor:", error);
    }
  }

  return (
    <div className="flex h-screen overflow-hidden bg-slate-100">
      <BirthdayModal isBirthday={isBirthday} />

      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  );
}
