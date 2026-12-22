import type { Metadata } from "next";
import { siteConfig } from "@/lib/seo";

const title = "Política de privacidad";

const description =
  "Conocé la política de privacidad y el tratamiento de datos personales del Instituto de Inglés I.N.K New Knowledge.";

export const metadata: Metadata = {
  title,

  description,

  alternates: {
    canonical: "/politica-de-privacidad",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    type: "website",
    title: `${title} | I.N.K`,
    description,
    url: `${siteConfig.url}/politica-de-privacidad`,
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    images: [siteConfig.ogImage],
  },

  twitter: {
    card: "summary_large_image",
    title: `${title} | I.N.K`,
    description,
    images: [siteConfig.ogImage],
  },
};

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
