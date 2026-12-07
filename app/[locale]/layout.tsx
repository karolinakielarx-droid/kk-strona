import { HtmlLangSync } from "@/components/i18n/HtmlLangSync";
import type { Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

const locales: Locale[] = ["en", "pl"];

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();

  return (
    <>
      <HtmlLangSync locale={locale as Locale} />
      {children}
    </>
  );
}
