import Script from "next/script";

type Props = { lab?: boolean };

/** afterInteractive = after hydration, so React won't wipe the .opn node main.js inserts */
export function SiteScripts({ lab = false }: Props) {
  return (
    <>
      <Script src="/js/main.js" strategy="afterInteractive" />
      {lab ? <Script src="/js/lab.js" strategy="afterInteractive" /> : null}
    </>
  );
}
