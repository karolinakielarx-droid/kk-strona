import { SITE_URL, type CaseSlug } from "@/lib/config";
import { localePath, type Locale } from "@/lib/i18n";
import { caseMeta } from "@/lib/seo/meta";

export function CaseJsonLd({
  locale,
  slug,
}: {
  locale: Locale;
  slug: CaseSlug;
}) {
  const meta = caseMeta[locale][slug];
  const workUrl = `${SITE_URL}${localePath(locale, "work")}`;
  const caseUrl = `${SITE_URL}${localePath(locale, `work/${slug}`)}`;
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: locale === "pl" ? "Strona główna" : "Home",
        item: `${SITE_URL}${localePath(locale)}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: locale === "pl" ? "Projekty" : "Work",
        item: workUrl,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: meta.title.replace(/\s—\sKarolina Kielar$/, ""),
        item: caseUrl,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
