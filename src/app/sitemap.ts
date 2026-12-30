import type { MetadataRoute } from "next";
import { SIQUEIRA_INFO } from "@/data/siqueira";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SIQUEIRA_INFO.siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
