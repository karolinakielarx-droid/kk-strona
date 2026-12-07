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

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Karolina Kielar",
  url: SITE_URL,
  inLanguage: ["en", "pl"],
  publisher: { "@type": "Person", name: "Karolina Kielar" },
};

export function JsonLd() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
    </>
  );
}
