import type { NextConfig } from "next";

const htmlRedirects = [
  { source: "/index.html", destination: "/", permanent: true },
  { source: "/about.html", destination: "/about", permanent: true },
  { source: "/work.html", destination: "/work", permanent: true },
  { source: "/karo-lab.html", destination: "/karo-lab", permanent: true },
  { source: "/privacy.html", destination: "/privacy", permanent: true },
  { source: "/pl/index.html", destination: "/pl", permanent: true },
  { source: "/pl/about.html", destination: "/pl/about", permanent: true },
  { source: "/pl/work.html", destination: "/pl/work", permanent: true },
  { source: "/pl/karo-lab.html", destination: "/pl/karo-lab", permanent: true },
  { source: "/pl/privacy.html", destination: "/pl/privacy", permanent: true },
  {
    source: "/work/:slug.html",
    destination: "/work/:slug",
    permanent: true,
  },
  {
    source: "/pl/work/:slug.html",
    destination: "/pl/work/:slug",
    permanent: true,
  },
  // Hide internal /en prefix if hit directly
  { source: "/en", destination: "/", permanent: true },
  { source: "/en/:path*", destination: "/:path*", permanent: true },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return htmlRedirects;
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        source: "/assets/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/icon-:size.png",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/favicon.:ext",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
