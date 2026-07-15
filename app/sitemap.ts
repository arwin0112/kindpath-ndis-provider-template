import type { MetadataRoute } from "next";
import { isPortfolioDemo, siteUrl } from "@/lib/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  if (isPortfolioDemo) return [];

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
