import { readFileSync } from "fs";
import { join } from "path";
import type { Locale } from "@/lib/i18n";

const root = process.cwd();

export function readPageHtml(locale: Locale, name: string): string {
  return readFileSync(join(root, "content", locale, `${name}.html`), "utf8");
}

export function readLabModal(locale: Locale): string {
  return readFileSync(join(root, "content", locale, "lab-modal.html"), "utf8");
}
