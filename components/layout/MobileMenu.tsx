import { localePath, type Locale } from "@/lib/i18n";

const copy = {
  en: {
    close: "Close menu",
    nav: "Mobile",
    work: "Work",
    about: "About me",
    contact: "Contact",
    email: "Email me",
  },
  pl: {
    close: "Zamknij menu",
    nav: "Mobilna",
    work: "Projekty",
    about: "O mnie",
    contact: "Kontakt",
    email: "Napisz do mnie",
  },
} as const;

type Props = {
  locale: Locale;
  path?: string;
};

export function MobileMenu({ locale, path = "" }: Props) {
  const t = copy[locale];
  const home = localePath(locale);
  const enHref = path ? `/${path}` : "/";
  const plHref = path ? `/pl/${path}` : "/pl";

  return (
    <div className="menu" id="menu" aria-hidden="true">
      <div className="menu__top">
        <a className="nav__name" href={home}>
          Karolina Kielar
        </a>
        <button
          type="button"
          className="burger"
          id="menuClose"
          aria-label={t.close}
          style={{ display: "grid" }}
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>
      </div>
      <nav className="menu__nav" aria-label={t.nav}>
        <a href={localePath(locale, "work")}>
          {t.work} <span>01</span>
        </a>
        <a href={localePath(locale, "about")}>
          {t.about} <span>02</span>
        </a>
        <a href={localePath(locale, "karo-lab")}>
          KARO LAB <span>03</span>
        </a>
        <a href="#contact">
          {t.contact} <span>04</span>
        </a>
      </nav>
      <div className="menu__bottom">
        <a
          className="btn btn--dark"
          href="mailto:karolinakielarx@gmail.com"
          style={{ padding: "0 26px" }}
        >
          {t.email}
        </a>
        <div className="menu__soc">
          <span className="lang">
            <a
              href={enHref}
              aria-current={locale === "en" ? "true" : undefined}
            >
              EN
            </a>
            <a
              href={plHref}
              aria-current={locale === "pl" ? "true" : undefined}
            >
              PL
            </a>
          </span>
          <div>
            <a
              href="https://www.instagram.com/karolaelar/"
              target="_blank"
              rel="noopener"
            >
              Instagram
            </a>
            <a
              href="https://www.linkedin.com/in/karolinakielar"
              target="_blank"
              rel="noopener"
            >
              LinkedIn
            </a>
            <a
              href="https://www.tiktok.com/@karolaelar"
              target="_blank"
              rel="noopener"
            >
              TikTok
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
