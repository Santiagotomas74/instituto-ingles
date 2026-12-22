import type { Metadata } from "next";
import { privateMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...privateMetadata,
  title: "Consulta de boletines",
};

export default function BoletinLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
