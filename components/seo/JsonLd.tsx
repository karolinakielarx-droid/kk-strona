import { SITE_URL } from "@/lib/config";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Karolina Kielar",
  alternateName: "Karolina Kielar-Gąsiorowska",
  url: SITE_URL,
  image: `${SITE_URL}/assets/img/portrait.webp`,
  jobTitle: "UI/UX & Graphic Designer",
  description:
    "UI/UX and graphic designer based in Kraków. Digital products and brand experiences that are clear, bold and built around people.",
  email: "mailto:karolinakielarx@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kraków",
    addressCountry: "PL",
  },
  knowsAbout: [
    "UI/UX design",
    "Graphic design",
    "Brand identity",
    "Web design",
    "Design systems",
  ],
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
  publisher: { "@id": `${SITE_URL}/#person` },
};

const professionalService = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#business`,
  name: "Karolina Kielar — UI/UX & Graphic Design",
  url: SITE_URL,
  image: `${SITE_URL}/assets/img/og.jpg`,
  priceRange: "$$",
  areaServed: "Worldwide",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kraków",
    addressCountry: "PL",
  },
  founder: { "@type": "Person", name: "Karolina Kielar", url: SITE_URL },
  sameAs: person.sameAs,
};

export function JsonLd() {
  const personWithId = { ...person, "@id": `${SITE_URL}/#person` };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personWithId) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(professionalService),
        }}
      />
    </>
  );
}
