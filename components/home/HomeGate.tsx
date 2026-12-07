"use client";

import { useCallback, useState } from "react";
import { HomeIntro } from "@/components/home/HomeIntro";
import type { Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
  children: React.ReactNode;
};

/**
 * Intro is a fixed curtain over the site. Children always stay in the HTML
 * so crawlers get full content (title, h1, copy, links) on first response.
 */
export function HomeGate({ locale, children }: Props) {
  const [showIntro, setShowIntro] = useState(true);
  const onDone = useCallback(() => setShowIntro(false), []);

  return (
    <>
      {showIntro ? <HomeIntro locale={locale} onDone={onDone} /> : null}
      {children}
    </>
  );
}
