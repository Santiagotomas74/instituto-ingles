import type { Metadata } from "next";

export const siteConfig = {
  name: "I.N.K Instituto de Inglés",
  fullName: "Instituto New Knowledge",
  shortName: "I.N.K",

  url: "https://institutodeinglesink.com.ar",

  title: "Instituto de Inglés en San Miguel | I.N.K",

  description:
    "Aprendé inglés en I.N.K Instituto New Knowledge, San Miguel. Cursos para niños, adolescentes y adultos, preparación Cambridge, clases presenciales y online.",

  locale: "es_AR",
  language: "es-AR",

  ogImage: "/og-image.jpg",
  logo: "/logo3.png",

  location: {
    streetAddress: "Marcos Sastre 4756",
    city: "San Miguel",
    province: "Buenos Aires",
    country: "Argentina",
    countryCode: "AR",

    fullAddress: "Marcos Sastre 4756, San Miguel, Buenos Aires, Argentina",
  },

  contact: {
    phone: "+541127108566",
    phoneDisplay: "11 2710-8566",

    secondaryPhone: "+541169810175",
    secondaryPhoneDisplay: "11 6981-0175",

    email: "newknowledge@live.com.ar",
    secondaryEmail: "institutoink2010@gmail.com",
  },

  openingHours: [
    {
      label: "Lunes a viernes",
      display: "17:00 a 20:30 hs",
      opens: "17:00",
      closes: "20:30",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    },
    {
      label: "Sábados",
      display: "08:30 a 13:30 hs",
      opens: "08:30",
      closes: "13:30",
      days: ["Saturday"],
    },
  ],

  social: {
    instagram: "https://www.instagram.com/i.n.k2010/",
    facebook: "https://www.facebook.com/institutoNK",
  },

  maps: {
    directions:
      "https://www.google.com/maps/search/?api=1&query=Instituto+New+Knowledge+Marcos+Sastre+4756+San+Miguel",

    embed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3285.6149704455106!2d-58.753302387921046!3d-34.56330285525341!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bc9632ce631f6b%3A0xf6206d3c20f731f9!2sInstituto%20New%20Knowledge!5e0!3m2!1ses-419!2sar!4v1779404183099!5m2!1ses-419!2sar",
  },
};
export const privateMetadata: Metadata = {
  robots: {
    index: false,
    follow: false,

    googleBot: {
      index: false,
      follow: false,
    },
  },
};
