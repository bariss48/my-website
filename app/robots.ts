import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Metadata routes must be static for `output: "export"`.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
