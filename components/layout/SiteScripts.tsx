import Script from "next/script";

/** afterInteractive = after hydration, so React won't wipe the .opn node main.js inserts */
export function SiteScripts() {
  return (
    <>
      <Script src="/js/main.js" strategy="afterInteractive" />
      <Script src="/js/lab.js" strategy="afterInteractive" />
    </>
  );
}
