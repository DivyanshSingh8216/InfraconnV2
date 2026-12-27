import type { MetadataRoute } from "next";
import { designs } from "./lib/designs";

const base = "https://infraconnv2.vercel.app";
export default function sitemap(): MetadataRoute.Sitemap {
  const core = ["", "/designs", "/approach", "/contact"].map((path) => ({ url: `${base}${path}`, changeFrequency: "weekly" as const, priority: path === "" ? 1 : 0.8 }));
  const listings = designs.map((design) => ({ url: `${base}/designs/${design.slug}`, changeFrequency: "monthly" as const, priority: 0.7 }));
  const studios = [...new Set(designs.map((design) => design.architectSlug))].map((slug) => ({ url: `${base}/architects/${slug}`, changeFrequency: "monthly" as const, priority: 0.5 }));
  return [...core, ...listings, ...studios];
}
