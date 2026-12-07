import type { Metadata } from "next";
import { OG_IMAGE, SITE_URL, type CaseSlug } from "@/lib/config";
import { localePath, type Locale } from "@/lib/i18n";
import { caseMeta, pageMeta } from "@/lib/seo/meta";

export function buildMetadata(
  locale: Locale,
  key: string,
  path = "",
): Metadata {
  const meta = pageMeta[locale][key];
  if (!meta) throw new Error(`Missing meta for ${locale}/${key}`);
  const url = `${SITE_URL}${localePath(locale, path)}`;
  const plUrl = `${SITE_URL}${localePath("pl", path)}`;
  const enUrl = `${SITE_URL}${localePath("en", path)}`;
  const title = meta.title;
  const description = meta.description;
  const ogTitle = meta.ogTitle ?? title;
  const ogDescription = meta.ogDescription ?? description;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: enUrl,
        pl: plUrl,
        "x-default": enUrl,
      },
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url,
      type: "website",
      images: [
        {
          url: OG_IMAGE,
          width: 1200,
          height: 630,
          alt: "Karolina Kielar — UI/UX & Graphic Designer. The designer for brands that don’t do boring.",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [OG_IMAGE],
    },
  };
}

export function buildCaseMetadata(locale: Locale, slug: CaseSlug): Metadata {
  const meta = caseMeta[locale][slug];
  const path = `work/${slug}`;
  const url = `${SITE_URL}${localePath(locale, path)}`;
  const plUrl = `${SITE_URL}${localePath("pl", path)}`;
  const enUrl = `${SITE_URL}${localePath("en", path)}`;

  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: url,
      languages: {
        en: enUrl,
        pl: plUrl,
        "x-default": enUrl,
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url,
      type: "website",
      images: [
        {
          url: OG_IMAGE,
          width: 1200,
          height: 630,
          alt: "Karolina Kielar — UI/UX & Graphic Designer. The designer for brands that don’t do boring.",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [OG_IMAGE],
    },
  };
}
