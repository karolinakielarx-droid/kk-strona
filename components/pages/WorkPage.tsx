import type { Locale } from "@/lib/i18n";
import En from "@/components/pages/en/work";
import Pl from "@/components/pages/pl/work";

export function WorkPage({ locale }: { locale: Locale }) {
  return locale === "pl" ? <Pl /> : <En />;
}
