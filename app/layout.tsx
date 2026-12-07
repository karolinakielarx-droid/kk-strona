import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import Script from "next/script";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL, UMAMI_WEBSITE_ID } from "@/lib/config";
import "@/styles/global.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Karolina Kielar — UI/UX & Graphic Designer",
    template: "%s",
  },
  description:
    "I design digital products and brand experiences that are clear, bold and built around people.",
  applicationName: "Karolina Kielar",
  authors: [{ name: "Karolina Kielar", url: SITE_URL }],
  creator: "Karolina Kielar",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "48x48" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#F75E02",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const h = await headers();
  const locale = h.get("x-locale") === "pl" ? "pl" : "en";

  return (
    <html lang={locale} className="js" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          href="/assets/fonts/Manrope-var.woff"
          as="font"
          type="font/woff"
          crossOrigin="anonymous"
        />
        {/* Before paint: intro-seen skips curtain; else black boot until React curtain hydrates */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var p=location.pathname;if(p==='/pl'||p.indexOf('/pl/')===0)document.documentElement.lang='pl';var home=p==='/'||p==='/pl'||p==='/pl/';if(sessionStorage.getItem('introSeen')||matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('intro-seen');return}if(home)document.documentElement.classList.add('opn-boot')}catch(e){}})();`,
          }}
        />
        <style
          dangerouslySetInnerHTML={{
            __html: `html.opn-boot,html.opn-boot body{background:#121212!important}html.intro-seen #home-intro{display:none!important}`,
          }}
        />
        <noscript>
          <style>{`.reveal,.reveal-fade{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <JsonLd />
        <Script
          src="https://cloud.umami.is/script.js"
          data-website-id={UMAMI_WEBSITE_ID}
          data-do-not-track="true"
          strategy="afterInteractive"
          defer
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
