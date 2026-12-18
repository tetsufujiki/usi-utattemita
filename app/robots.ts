import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const siteUrl = "https://utattemita.united-studio.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
