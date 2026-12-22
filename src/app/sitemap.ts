import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      changeFrequency: "weekly",
      priority: 1,
    },

    {
      url: `${siteConfig.url}/inscriptions`,
      changeFrequency: "monthly",
      priority: 0.9,
    },

    {
      url: `${siteConfig.url}/politica-de-privacidad`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
