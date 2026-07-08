import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/privacy", "/feedback"],
        disallow: ["/api/", "/uninstall"],
      },
    ],
    sitemap: "https://webvault-official.vercel.app/sitemap.xml",
  };
}
