import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { NotFoundPage } from "@/components/pages/NotFoundPage";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Page not found — Karolina Kielar",
  robots: { index: false, follow: true },
};

/** Global 404 — root layout has no `<html>`, so this document must be complete. */
export default function NotFound() {
  return (
    <html lang="en" className="js">
      <head>
        <JsonLd />
      </head>
      <body>
        <SiteShell locale="en" path="" lab={false}>
          <NotFoundPage locale="en" />
        </SiteShell>
      </body>
    </html>
  );
}
