import type { Metadata } from "next";
import { site } from "@/data/site";

type PageMeta = { title: string; description: string; path: string };

export function buildMetadata({ title, description, path }: PageMeta): Metadata {
  const url = `${site.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${title} | ${site.name}`, description, url, siteName: site.name, type: "website", locale: "en_US" },
  };
}
