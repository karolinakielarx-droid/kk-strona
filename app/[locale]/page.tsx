import { HomeGate } from "@/components/home/HomeGate";
import { SiteShell } from "@/components/layout/SiteShell";
import { HtmlFragment } from "@/components/content/HtmlFragment";
import { readPageHtml } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/build";
import type { Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ locale: string }> };

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "pl" }];
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "pl") return {};
  return buildMetadata(locale, "home", "");
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "pl") notFound();
  const html = readPageHtml(locale as Locale, "home");
  return (
    <HomeGate locale={locale as Locale}>
      <SiteShell locale={locale as Locale} path="" current={null} lab>
        <link
          rel="preload"
          href="/assets/img/karolab-hero.webp"
          as="image"
          type="image/webp"
        />
        <HtmlFragment html={html} />
      </SiteShell>
    </HomeGate>
  );
}
