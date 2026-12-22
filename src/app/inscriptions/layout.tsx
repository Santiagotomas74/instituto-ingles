import type { Metadata } from "next";
import { siteConfig } from "@/lib/seo";

const title = "Inscripciones a cursos de inglés en San Miguel";

const description =
  "Solicitá información sobre los cursos de inglés de I.N.K Instituto New Knowledge en San Miguel. Programas para niños, adolescentes y adultos, modalidades presenciales y online.";

export const metadata: Metadata = {
  title,

  description,

  alternates: {
    canonical: "/inscriptions",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    type: "website",
    title: `${title} | I.N.K`,
    description,
    url: `${siteConfig.url}/inscriptions`,
    siteName: siteConfig.name,
    locale: siteConfig.locale,

    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Inscripciones a cursos de inglés en I.N.K",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `${title} | I.N.K`,
    description,
    images: [siteConfig.ogImage],
  },
};

export default function InscriptionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
