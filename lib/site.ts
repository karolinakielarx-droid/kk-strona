/** Barrel — prefer importing from `@/lib/config`, `@/lib/i18n`, `@/lib/seo/*`. */
export { CASE_SLUGS, OG_IMAGE, SITE_URL, UMAMI_WEBSITE_ID, type CaseSlug } from "@/lib/config";
export { alternatePath, localePath, type Locale } from "@/lib/i18n";
export { caseMeta, pageMeta } from "@/lib/seo/meta";
export { buildCaseMetadata, buildMetadata } from "@/lib/seo/build";
