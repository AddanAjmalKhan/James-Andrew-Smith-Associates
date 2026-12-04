import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { articles } from "@/data/articles";
import { practiceDetails } from "@/data/practice-areas";
import { attorneys } from "@/data/attorneys";

const routes = [
  "", "/about", "/practice-areas", "/ttab-representation", "/trademark-infringement", "/damages-compensation",
  "/attorneys", "/case-experience", "/insights", "/contact", "/privacy-policy", "/legal-disclaimer",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...routes,
    ...Object.keys(practiceDetails).map((s) => `/practice-areas/${s}`),
    ...articles.map((a) => `/insights/${a.slug}`),
    ...attorneys.map((a) => `/attorneys/${a.slug}`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date() }));
}
