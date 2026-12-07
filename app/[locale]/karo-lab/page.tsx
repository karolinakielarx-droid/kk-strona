import { SiteShell } from "@/components/layout/SiteShell";
import { KaroLabPage } from "@/components/pages/KaroLabPage";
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
  return buildMetadata(locale, "karo-lab", "karo-lab");
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (locale !== "en" && locale !== "pl") notFound();
  return (
    <SiteShell
      locale={locale as Locale}
      path="karo-lab"
      current="karo-lab"
      lab
    >
      <link
        rel="preload"
        href="/assets/img/lab-stack.webp"
        as="image"
        type="image/webp"
      />
      <KaroLabPage locale={locale as Locale} />
    </SiteShell>
  );
}
