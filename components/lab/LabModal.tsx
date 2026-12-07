import type { Locale } from "@/lib/i18n";
import En from "@/components/pages/en/lab-modal";
import Pl from "@/components/pages/pl/lab-modal";

/** Server-rendered LAB modal markup (client logic in `/js/lab.js`). */
export function LabModal({ locale }: { locale: Locale }) {
  return locale === "pl" ? <Pl /> : <En />;
}
