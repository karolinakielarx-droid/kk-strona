import Script from "next/script";
import { JsonLd } from "@/components/seo/JsonLd";
import { UMAMI_WEBSITE_ID } from "@/lib/config";
import type { Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

const locales: Locale[] = ["en", "pl"];

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();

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
            __html: `(function(){try{var p=location.pathname;var home=p==='/'||p==='/pl'||p==='/pl/';if(sessionStorage.getItem('introSeen')||matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('intro-seen');return}if(home)document.documentElement.classList.add('opn-boot')}catch(e){}})();`,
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
          strategy="lazyOnload"
          defer
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
