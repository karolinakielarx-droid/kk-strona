import { SITE_URL } from "@/lib/config";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Karolina Kielar",
  alternateName: "Karolina Kielar-Gąsiorowska",
  url: SITE_URL,
  image: `${SITE_URL}/assets/img/portrait.webp`,
  jobTitle: "UI/UX & Graphic Designer",
  email: "mailto:karolinakielarx@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kraków",
    addressCountry: "PL",
  },
  sameAs: [
    "https://www.instagram.com/karolaelar/",
    "https://www.linkedin.com/in/karolinakielar",
    "https://www.tiktok.com/@karolaelar",
  ],
};

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
    />
  );
}
