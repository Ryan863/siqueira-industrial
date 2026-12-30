import type { MetadataRoute } from "next";
import { SIQUEIRA_INFO } from "@/data/siqueira";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SIQUEIRA_INFO.siteUrl}/sitemap.xml`,
  };
}
