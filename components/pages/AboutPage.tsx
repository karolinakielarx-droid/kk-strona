import type { Locale } from "@/lib/i18n";
import En from "@/components/pages/en/about";
import Pl from "@/components/pages/pl/about";

export function AboutPage({ locale }: { locale: Locale }) {
  return locale === "pl" ? <Pl /> : <En />;
}
