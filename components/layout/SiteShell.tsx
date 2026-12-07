import type { Locale } from "@/lib/i18n";
import { LabModal } from "@/components/lab/LabModal";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteScripts } from "@/components/layout/SiteScripts";

type Props = {
  locale: Locale;
  path?: string;
  current?: "work" | "about" | "karo-lab" | null;
  children: React.ReactNode;
};

/** Site chrome: header, menu, page body, footer, lab modal, legacy scripts. */
export function SiteShell({
  locale,
  path = "",
  current = null,
  children,
}: Props) {
  return (
    <>
      <SiteHeader locale={locale} path={path} current={current} />
      <MobileMenu locale={locale} path={path} />
      {children}
      <SiteFooter locale={locale} />
      <LabModal locale={locale} />
      <SiteScripts />
    </>
  );
}
