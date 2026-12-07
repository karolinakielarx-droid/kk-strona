import { SiteShell } from "@/components/layout/SiteShell";
import { HtmlFragment } from "@/components/content/HtmlFragment";
import { readPageHtml } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/build";
import type { Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";
import "@/styles/pages.css";

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "pl" }];
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "pl") return {};
  return buildMetadata(locale, "privacy", "privacy");
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "pl") notFound();
  const html = readPageHtml(locale as Locale, "privacy");
  return (
    <SiteShell
      locale={locale as Locale}
      path="privacy"
      current={null}
    >
      <HtmlFragment html={html} />
    </SiteShell>
  );
}
