import type { MetadataRoute } from "next";
import { SITE_URL, toAssetUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/cgi-bin/"],
      },
    ],
    sitemap: toAssetUrl("/sitemap.xml"),
    host: SITE_URL,
  };
}
