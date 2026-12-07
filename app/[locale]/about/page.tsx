import { SiteShell } from "@/components/layout/SiteShell";
import { AboutPage } from "@/components/pages/AboutPage";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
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
  return buildMetadata(locale, "about", "about");
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "pl") notFound();
  return (
    <SiteShell locale={locale as Locale} path="about" current="about">
      <FaqJsonLd locale={locale as Locale} />
      <AboutPage locale={locale as Locale} />
    </SiteShell>
  );
}
