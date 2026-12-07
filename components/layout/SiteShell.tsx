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
  /** Load lab modal + lab.js (home + karo-lab only). */
  lab?: boolean;
  children: React.ReactNode;
};

/** Site chrome: header, menu, page body, footer, optional lab, legacy scripts. */
export function SiteShell({
  locale,
  path = "",
  current = null,
  lab = false,
  children,
}: Props) {
  return (
    <>
      <SiteHeader locale={locale} path={path} current={current} />
      <MobileMenu locale={locale} path={path} />
      {children}
      <SiteFooter locale={locale} />
      {lab ? <LabModal locale={locale} /> : null}
      <SiteScripts lab={lab} />
    </>
  );
}
