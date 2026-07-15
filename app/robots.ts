import type { MetadataRoute } from "next";
import { isPortfolioDemo, siteUrl } from "@/lib/portfolio";

export default function robots(): MetadataRoute.Robots {
  if (isPortfolioDemo) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
