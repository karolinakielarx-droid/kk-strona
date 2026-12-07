"use client";

import { useCallback, useState } from "react";
import { HomeIntro } from "@/components/home/HomeIntro";
import type { Locale } from "@/lib/i18n";

type Props = {
  locale: Locale;
  children: React.ReactNode;
};

/** Intro XOR site. */
export function HomeGate({ locale, children }: Props) {
  const [showIntro, setShowIntro] = useState(true);
  const onDone = useCallback(() => setShowIntro(false), []);

  return showIntro ? (
    <HomeIntro locale={locale} onDone={onDone} />
  ) : (
    children
  );
}
