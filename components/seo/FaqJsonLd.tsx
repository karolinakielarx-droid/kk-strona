import type { Locale } from "@/lib/i18n";

const faq: Record<Locale, { q: string; a: string }[]> = {
  en: [
    {
      q: "What do you design?",
      a: "I design websites, web and mobile apps, dashboards, design systems and brand identities. I also create visual content for brands and social media.",
    },
    {
      q: "Can you build the website too?",
      a: "Yes! I can do more than just design your website. I can also build it and take it live.",
    },
    {
      q: "Which industries have you worked in?",
      a: "I’ve worked with clients across various industries, including finance, real estate, healthcare, e-commerce, travel and technology. I’m always happy to explore something new.",
    },
    {
      q: "Where are you based?",
      a: "I’m based in Kraków, Poland, and work remotely with clients from different parts of the world.",
    },
    {
      q: "How do we start?",
      a: "Just send me an email with a few details about your project, goals and timeline. I’ll get back to you to discuss the details and next steps.",
    },
  ],
  pl: [
    {
      q: "Co projektujesz?",
      a: "Projektuję strony internetowe, aplikacje webowe i mobilne, dashboardy, systemy projektowe oraz identyfikacje wizualne. Tworzę również materiały graficzne i treści do mediów społecznościowych.",
    },
    {
      q: "Czy zajmujesz się również wdrażaniem stron?",
      a: "Tak! Mogę zająć się nie tylko projektem strony, ale też jej wdrożeniem i uruchomieniem.",
    },
    {
      q: "Z jakimi branżami pracujesz?",
      a: "Pracowałam z klientami z różnych branż, m.in. finansów, nieruchomości, ochrony zdrowia, e-commerce, turystyki i technologii. Zawsze chętnie poznaję coś nowego.",
    },
    {
      q: "Gdzie pracujesz?",
      a: "Mieszkam w Krakowie i pracuję zdalnie z klientami z różnych części świata.",
    },
    {
      q: "Jak rozpocząć współpracę?",
      a: "Wyślij mi e-mail z kilkoma informacjami o projekcie, celach i terminie. Odezwę się, żeby omówić szczegóły i kolejne kroki.",
    },
  ],
};

export function FaqJsonLd({ locale }: { locale: Locale }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq[locale].map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
