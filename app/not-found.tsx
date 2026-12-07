import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { HtmlFragment } from "@/components/content/HtmlFragment";
import { readPageHtml } from "@/lib/content";

export const metadata: Metadata = {
  title: "Page not found — Karolina Kielar",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  const html = readPageHtml("en", "404");
  return (
    <SiteShell locale="en" path="">
      <HtmlFragment html={html} />
    </SiteShell>
  );
}
