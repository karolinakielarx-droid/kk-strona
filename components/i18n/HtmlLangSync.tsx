"use client";

import { useEffect } from "react";
import type { Locale } from "@/lib/i18n";

/** Keeps `<html lang>` + `js` in sync (root layout has no locale). */
export function HtmlLangSync({ locale }: { locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.classList.add("js");
  }, [locale]);
  return null;
}
