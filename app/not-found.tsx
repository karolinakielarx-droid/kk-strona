import { SiteShell } from "@/components/layout/SiteShell";
import { HtmlFragment } from "@/components/content/HtmlFragment";
import { readPageHtml } from "@/lib/content";

export default function NotFound() {
  const html = readPageHtml("en", "404");
  return (
    <SiteShell locale="en" path="">
      <HtmlFragment html={html} />
    </SiteShell>
  );
}
