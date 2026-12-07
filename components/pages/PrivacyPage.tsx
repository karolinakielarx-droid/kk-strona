import type { Locale } from "@/lib/i18n";
import En from "@/components/pages/en/privacy";
import Pl from "@/components/pages/pl/privacy";

export function PrivacyPage({ locale }: { locale: Locale }) {
  return locale === "pl" ? <Pl /> : <En />;
}
