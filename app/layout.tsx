import type { Metadata, Viewport } from "next";
import { SITE_URL } from "@/lib/config";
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

/** Locale segment owns `<html lang>` so PL/EN static HTML is correct without JS. */
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
