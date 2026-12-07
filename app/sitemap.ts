import type { MetadataRoute } from "next";
import { CASE_SLUGS, SITE_URL } from "@/lib/config";
import { localePath } from "@/lib/i18n";

const staticPaths = [
  { path: "", priority: 1, changeFrequency: "weekly" as const },
  { path: "work", priority: 0.9, changeFrequency: "weekly" as const },
  { path: "about", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "karo-lab", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "privacy", priority: 0.3, changeFrequency: "yearly" as const },
];

function languagesFor(path: string) {
  return {
    en: `${SITE_URL}${localePath("en", path)}`,
    pl: `${SITE_URL}${localePath("pl", path)}`,
    "x-default": `${SITE_URL}${localePath("en", path)}`,
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of ["en", "pl"] as const) {
    for (const page of staticPaths) {
      entries.push({
        url: `${SITE_URL}${localePath(locale, page.path)}`,
        lastModified: now,
        changeFrequency: page.changeFrequency,
        priority: page.priority,
        alternates: { languages: languagesFor(page.path) },
      });
    }
    for (const slug of CASE_SLUGS) {
      const path = `work/${slug}`;
      entries.push({
        url: `${SITE_URL}${localePath(locale, path)}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: { languages: languagesFor(path) },
      });
    }
  }

  return entries;
}
