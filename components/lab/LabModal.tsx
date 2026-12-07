import { readLabModal } from "@/lib/content";
import type { Locale } from "@/lib/i18n";

/** Server-rendered LAB modal markup (client logic in `/js/lab.js`). */
export function LabModal({ locale }: { locale: Locale }) {
  const html = readLabModal(locale);
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
