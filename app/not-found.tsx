import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { HtmlFragment } from "@/components/content/HtmlFragment";
import { readPageHtml } from "@/lib/content";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Page not found — Karolina Kielar",
  robots: { index: false, follow: true },
};

/** Global 404 — root layout has no `<html>`, so this document must be complete. */
export default function NotFound() {
  const html = readPageHtml("en", "404");
  return (
    <html lang="en" className="js">
      <head>
        <JsonLd />
      </head>
      <body>
        <SiteShell locale="en" path="" lab={false}>
          <HtmlFragment html={html} />
        </SiteShell>
      </body>
    </html>
  );
}
