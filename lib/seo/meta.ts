import type { CaseSlug } from "@/lib/config";
import type { Locale } from "@/lib/i18n";

type PageMeta = {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
};

export const pageMeta: Record<
  Locale,
  Record<string, PageMeta>
> = {
  en: {
    home: {
      title: "Karolina Kielar — UI/UX & Graphic Designer",
      description:
        "I design digital products and brand experiences that are clear, bold and built around people. UI/UX, graphic design and content creation — Kraków, Poland.",
      ogTitle: "Karolina Kielar — The designer for brands that don’t do boring.",
      ogDescription:
        "UI/UX & graphic designer based in Kraków. Selected work, services and process.",
    },
    about: {
      title: "About — Karolina Kielar",
      description:
        "UI/UX and graphic designer based in Kraków. Services, process, FAQ and experience.",
    },
    work: {
      title: "Work — Karolina Kielar",
      description:
        "Selected UI/UX and graphic design projects by Karolina Kielar.",
    },
    "karo-lab": {
      title: "KARO LAB — Karolina Kielar",
      description:
        "KARO LAB is a free, browser-based motion-blur experiment. Upload a photo, play with camera or layer movement, and download the result — processed locally.",
    },
    privacy: {
      title: "Privacy & Cookies — Karolina Kielar",
      description:
        "How this website handles privacy, analytics and technical data.",
    },
  },
  pl: {
    home: {
      title: "Karolina Kielar — projektantka UI/UX i grafiki",
      description:
        "Projektuję produkty cyfrowe i doświadczenia marek, które są czytelne, odważne i budowane wokół ludzi. UI/UX, grafika i content — Kraków.",
      ogTitle:
        "Karolina Kielar — projektantka dla marek, które nie lubią nudy.",
      ogDescription:
        "Projektantka UI/UX i grafiki z Krakowa. Wybrane projekty, usługi i proces.",
    },
    about: {
      title: "O mnie — Karolina Kielar",
      description:
        "Projektantka UI/UX i grafiki z Krakowa. Usługi, proces, FAQ i doświadczenie.",
    },
    work: {
      title: "Projekty — Karolina Kielar",
      description:
        "Wybrane projekty UI/UX i graficzne Karoliny Kielar.",
    },
    "karo-lab": {
      title: "KARO LAB — Karolina Kielar",
      description:
        "KARO LAB to darmowy eksperyment motion blur w przeglądarce. Wrzuć zdjęcie, pobaw się ruchem kamery lub warstw i pobierz efekt — przetwarzanie lokalne.",
    },
    privacy: {
      title: "Prywatność i cookies — Karolina Kielar",
      description:
        "Jak ta strona traktuje prywatność, analitykę i dane techniczne.",
    },
  },
};

/** Case study titles/descriptions pulled from legacy <title>/<meta> where needed */
export const caseMeta: Record<
  Locale,
  Record<CaseSlug, PageMeta>
> = {
  en: {
    chemence: {
      title: "Chemence Medical — Karolina Kielar",
      description:
        "Website design for Chemence Medical, a company specialising in medical adhesives and wound-closure solutions.",
    },
    "deer-design": {
      title: "Deer Design — Karolina Kielar",
      description:
        "A website for Deer Design, an interior design studio. The project focused on presenting the brand’s portfolio.",
    },
    "ft-alternatives": {
      title: "Alternatives by Franklin Templeton — Karolina Kielar",
      description:
        "UI/UX design for Alternatives by Franklin Templeton — a fintech product experience.",
    },
    ktis: {
      title: "KTIS — Karolina Kielar",
      description:
        "Website design for KTIS 98.5, focused on clear information architecture and a distinctive visual system.",
    },
    monsoon: {
      title: "MONSOON — Karolina Kielar",
      description:
        "A digital presence for MONSOON — marketing and brand storytelling online.",
    },
    partners: {
      title: "&Partners — Karolina Kielar",
      description:
        "Website design for &Partners, a wealth management brand.",
    },
    rapala: {
      title: "Rapala — Karolina Kielar",
      description:
        "A new website for Rapala Travel Concierge, a boutique travel brand specialising in tailor-made luxury journeys.",
    },
    "zielony-parapet": {
      title: "Zielony Parapet — Karolina Kielar",
      description:
        "An e-commerce project for a Polish online plant store focused on an intuitive shopping journey.",
    },
  },
  pl: {
    chemence: {
      title: "Chemence Medical — Karolina Kielar",
      description:
        "Projekt strony dla Chemence Medical — firmy specjalizującej się w medycznych klejach i rozwiązaniach do zamykania ran.",
    },
    "deer-design": {
      title: "Deer Design — Karolina Kielar",
      description:
        "Strona dla Deer Design, studia projektowania wnętrz. Projekt skupiał się na prezentacji portfolio marki.",
    },
    "ft-alternatives": {
      title: "Alternatives by Franklin Templeton — Karolina Kielar",
      description:
        "Projekt UI/UX dla Alternatives by Franklin Templeton — doświadczenie produktu fintech.",
    },
    ktis: {
      title: "KTIS — Karolina Kielar",
      description:
        "Projekt strony KTIS 98.5 — czytelna architektura informacji i wyróżniający się system wizualny.",
    },
    monsoon: {
      title: "MONSOON — Karolina Kielar",
      description:
        "Obecność cyfrowa MONSOON — marketing i storytelling marki online.",
    },
    partners: {
      title: "&Partners — Karolina Kielar",
      description:
        "Projekt strony dla &Partners — marki wealth management.",
    },
    rapala: {
      title: "Rapala — Karolina Kielar",
      description:
        "Nowa strona Rapala Travel Concierge — butikowej marki podróżniczej specjalizującej się w luksusowych wyjazdach szytych na miarę.",
    },
    "zielony-parapet": {
      title: "Zielony Parapet — Karolina Kielar",
      description:
        "Projekt e-commerce dla polskiego sklepu z roślinami — intuicyjna ścieżka zakupowa.",
    },
  },
};
