import type { Metadata } from "next";
import { OG_IMAGE, SITE_URL, type CaseSlug } from "@/lib/config";
import { localePath, type Locale } from "@/lib/i18n";
import { caseMeta, pageMeta } from "@/lib/seo/meta";

const OG_ALT =
  "Karolina Kielar — UI/UX & Graphic Designer. The designer for brands that don’t do boring.";

function ogLocale(locale: Locale) {
  return locale === "pl" ? "pl_PL" : "en_US";
}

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
    authors: [{ name: "Karolina Kielar", url: SITE_URL }],
    creator: "Karolina Kielar",
    publisher: "Karolina Kielar",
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
      siteName: "Karolina Kielar",
      locale: ogLocale(locale),
      alternateLocale: locale === "pl" ? ["en_US"] : ["pl_PL"],
      type: "website",
      images: [
        {
          url: OG_IMAGE,
          width: 1200,
          height: 630,
          alt: OG_ALT,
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

/** Work-grid detail shots (~1288×800) — better OG crop than case heroes. */
const CASE_OG_IMAGE: Record<CaseSlug, string> = {
  chemence: "detail-chemence.webp",
  "deer-design": "detail-deer.webp",
  "ft-alternatives": "detail-ft.webp",
  ktis: "detail-ktis.webp",
  monsoon: "detail-monsoon.webp",
  partners: "detail-partners.webp",
  rapala: "detail-rapala.webp",
  "zielony-parapet": "detail-zielony.webp",
};

export function buildCaseMetadata(locale: Locale, slug: CaseSlug): Metadata {
  const meta = caseMeta[locale][slug];
  const path = `work/${slug}`;
  const url = `${SITE_URL}${localePath(locale, path)}`;
  const plUrl = `${SITE_URL}${localePath("pl", path)}`;
  const enUrl = `${SITE_URL}${localePath("en", path)}`;
  const caseImage = `${SITE_URL}/assets/img/work/${CASE_OG_IMAGE[slug]}`;

  return {
    title: meta.title,
    description: meta.description,
    authors: [{ name: "Karolina Kielar", url: SITE_URL }],
    creator: "Karolina Kielar",
    publisher: "Karolina Kielar",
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
      siteName: "Karolina Kielar",
      locale: ogLocale(locale),
      alternateLocale: locale === "pl" ? ["en_US"] : ["pl_PL"],
      type: "article",
      images: [
        {
          url: caseImage,
          width: 1288,
          height: 800,
          alt: meta.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [caseImage],
    },
  };
}
