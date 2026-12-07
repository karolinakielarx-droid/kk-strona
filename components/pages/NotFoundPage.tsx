import type { Locale } from "@/lib/i18n";
import En from "@/components/pages/en/404";
import Pl from "@/components/pages/pl/404";

export function NotFoundPage({ locale = "en" }: { locale?: Locale }) {
  return locale === "pl" ? <Pl /> : <En />;
}
