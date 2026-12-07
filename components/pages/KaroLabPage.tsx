import type { Locale } from "@/lib/i18n";
import En from "@/components/pages/en/karo-lab";
import Pl from "@/components/pages/pl/karo-lab";

export function KaroLabPage({ locale }: { locale: Locale }) {
  return locale === "pl" ? <Pl /> : <En />;
}
