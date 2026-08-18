import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const siteUrl = "https://skillonomia.ai";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/docs/`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
