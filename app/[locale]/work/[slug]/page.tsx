import { SiteShell } from "@/components/layout/SiteShell";
import { HtmlFragment } from "@/components/content/HtmlFragment";
import { CaseJsonLd } from "@/components/seo/CaseJsonLd";
import { readPageHtml } from "@/lib/content";
import { buildCaseMetadata } from "@/lib/seo/build";
import { CASE_SLUGS, type CaseSlug } from "@/lib/config";
import type { Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";
import "@/styles/cases.css";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  const locales: Locale[] = ["en", "pl"];
  return locales.flatMap((locale) =>
    CASE_SLUGS.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  if (locale !== "en" && locale !== "pl") return {};
  if (!CASE_SLUGS.includes(slug as CaseSlug)) return {};
  return buildCaseMetadata(locale, slug as CaseSlug);
}

export default async function CasePage({ params }: Props) {
  const { locale, slug } = await params;
  if (locale !== "en" && locale !== "pl") notFound();
  if (!CASE_SLUGS.includes(slug as CaseSlug)) notFound();
  const html = readPageHtml(locale, `work/${slug}`);
  return (
    <SiteShell locale={locale} path={`work/${slug}`} current="work">
      <CaseJsonLd locale={locale} slug={slug as CaseSlug} />
      <HtmlFragment html={html} />
    </SiteShell>
  );
}
