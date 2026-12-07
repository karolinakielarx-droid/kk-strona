import type { Locale } from "@/lib/i18n";
import En from "@/components/pages/en/home";
import Pl from "@/components/pages/pl/home";

export function HomePage({ locale }: { locale: Locale }) {
  return locale === "pl" ? <Pl /> : <En />;
}
