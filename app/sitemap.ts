import type { MetadataRoute } from "next";
import { CASE_SLUGS, SITE_URL } from "@/lib/config";
import { localePath } from "@/lib/i18n";

const staticPaths = ["", "about", "work", "karo-lab", "privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of ["en", "pl"] as const) {
    for (const path of staticPaths) {
      entries.push({
        url: `${SITE_URL}${localePath(locale, path)}`,
      });
    }
    for (const slug of CASE_SLUGS) {
      entries.push({
        url: `${SITE_URL}${localePath(locale, `work/${slug}`)}`,
      });
    }
  }

  return entries;
}
