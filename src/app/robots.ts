import type { MetadataRoute } from "next";
import { IS_TEST_DEPLOYMENT, SITE_URL, toAssetUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  if (IS_TEST_DEPLOYMENT) {
    return {
      rules: [
        {
          userAgent: "*",
          disallow: "/",
        },
      ],
    };
  }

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
