import type { Metadata } from "next";

import { siteConfig } from "@/lib/seo";

import Hero from "@/components/hero/Hero";
import Levels from "@/components/levels/Levels";
import FeaturesSection from "@/components/features/Features";
import CTASection from "@/components/CTASection";
import MethodologySection from "@/components/meyhodology/Methodology";
import About from "@/components/about/About";
import CambridgeSection from "@/components/cambridge/Cambridge";
import ModalitiesSection from "@/components/modality/Modalidades";
import TeachersSection from "@/components/teachers/Teachers";
import TestimonialsSection from "@/components/testimonios/Testimonials";
import StatsSection from "@/components/stats/Stats";
import ContactSection from "@/components/contact/ContactSection";
import Footer from "@/components/footer/Footer";
import Navbar from "@/components/navbar/Navbar";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: {
    absolute: siteConfig.title,
  },

  description: siteConfig.description,

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,

    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "I.N.K Instituto de Inglés en San Miguel",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
};

const organizationId = `${siteConfig.url}/#organization`;

const websiteId = `${siteConfig.url}/#website`;

const webpageId = `${siteConfig.url}/#webpage`;

const jsonLd = {
  "@context": "https://schema.org",

  "@graph": [
    /* INSTITUCIÓN EDUCATIVA */
    {
      "@type": ["EducationalOrganization", "LocalBusiness"],

      "@id": organizationId,

      name: siteConfig.name,
      alternateName: siteConfig.fullName,

      url: siteConfig.url,
      description: siteConfig.description,

      logo: `${siteConfig.url}${siteConfig.logo}`,
      image: `${siteConfig.url}${siteConfig.ogImage}`,

      foundingDate: "2010",

      telephone: siteConfig.contact.phone,
      email: siteConfig.contact.email,

      address: {
        "@type": "PostalAddress",

        streetAddress: siteConfig.location.streetAddress,

        addressLocality: siteConfig.location.city,

        addressRegion: siteConfig.location.province,

        addressCountry: siteConfig.location.countryCode,
      },

      areaServed: {
        "@type": "City",
        name: siteConfig.location.city,

        containedInPlace: {
          "@type": "AdministrativeArea",
          name: siteConfig.location.province,
        },
      },

      openingHoursSpecification: siteConfig.openingHours.map((schedule) => ({
        "@type": "OpeningHoursSpecification",

        dayOfWeek: schedule.days.map((day) => `https://schema.org/${day}`),

        opens: schedule.opens,
        closes: schedule.closes,
      })),

      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: siteConfig.contact.phone,
          email: siteConfig.contact.email,
          contactType: "customer service",
          areaServed: "AR",
          availableLanguage: "Spanish",
        },
        {
          "@type": "ContactPoint",
          telephone: siteConfig.contact.secondaryPhone,
          email: siteConfig.contact.secondaryEmail,
          contactType: "customer service",
          areaServed: "AR",
          availableLanguage: "Spanish",
        },
      ],

      hasMap: siteConfig.maps.directions,

      sameAs: [siteConfig.social.instagram, siteConfig.social.facebook],
    },

    /* SITIO WEB */
    {
      "@type": "WebSite",

      "@id": websiteId,

      url: siteConfig.url,
      name: siteConfig.name,
      alternateName: siteConfig.fullName,

      description: siteConfig.description,

      inLanguage: siteConfig.language,

      publisher: {
        "@id": organizationId,
      },
    },

    /* PÁGINA PRINCIPAL */
    {
      "@type": "WebPage",

      "@id": webpageId,

      url: siteConfig.url,
      name: siteConfig.title,

      description: siteConfig.description,

      inLanguage: siteConfig.language,

      isPartOf: {
        "@id": websiteId,
      },

      about: {
        "@id": organizationId,
      },

      mainEntity: {
        "@id": organizationId,
      },

      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${siteConfig.url}${siteConfig.ogImage}`,
        width: 1200,
        height: 630,
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      {/* DATOS ESTRUCTURADOS */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <Navbar />

      <main id="main-content">
        <Hero />

        <About />

        <FeaturesSection />

        <Levels />

        <CambridgeSection />

        <MethodologySection />

        <ModalitiesSection />

        <TeachersSection />

        <TestimonialsSection />

        <StatsSection />

        <CTASection />

        <ContactSection />
      </main>

      <Footer />

      <WhatsAppButton />
    </>
  );
}
