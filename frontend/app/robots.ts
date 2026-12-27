import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: ["/account/", "/admin/", "/architect/"] }, sitemap: "https://infraconnv2.vercel.app/sitemap.xml" };
}
