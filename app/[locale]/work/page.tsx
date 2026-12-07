import { SiteShell } from "@/components/layout/SiteShell";
import { WorkPage } from "@/components/pages/WorkPage";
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
  return buildMetadata(locale, "work", "work");
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "pl") notFound();
  return (
    <SiteShell locale={locale as Locale} path="work" current="work">
      <WorkPage locale={locale as Locale} />
    </SiteShell>
  );
}
