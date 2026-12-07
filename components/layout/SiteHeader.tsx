import { localePath, type Locale } from "@/lib/i18n";

const copy = {
  en: {
    homeAria: "Karolina Kielar — home",
    avail: "Available for projects",
    langAria: "Language",
    navAria: "Main",
    work: "Work",
    about: "About me",
    email: "Email me",
    openMenu: "Open menu",
    skip: "Skip to content",
  },
  pl: {
    homeAria: "Karolina Kielar — strona główna",
    avail: "Dostępna do współpracy",
    langAria: "Język",
    navAria: "Główna",
    work: "Projekty",
    about: "O mnie",
    email: "Napisz do mnie",
    openMenu: "Otwórz menu",
    skip: "Przejdź do treści",
  },
} as const;

type Props = {
  locale: Locale;
  /** Path without locale prefix, e.g. "", "about", "work/rapala" */
  path?: string;
  current?: "work" | "about" | "karo-lab" | null;
};

export function SiteHeader({ locale, path = "", current = null }: Props) {
  const t = copy[locale];
  const home = localePath(locale);
  const enHref = path ? `/${path}` : "/";
  const plHref = path ? `/pl/${path}` : "/pl";

  return (
    <>
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <header className="nav">
        <div className="nav__in">
          <a className="nav__name" href={home} aria-label={t.homeAria}>
            Karolina Kielar
          </a>
          <div className="nav__mid">
            <span className="avail">
              <i className="dot" />
              {t.avail}
            </span>
            <span className="clock">
              Kraków <b id="clock">--:--</b> <span id="tz">CET</span>
            </span>
          </div>
          <div className="nav__right">
            <div className="lang" role="group" aria-label={t.langAria}>
              <a
                href={enHref}
                hrefLang="en"
                aria-current={locale === "en" ? "true" : undefined}
              >
                EN
              </a>
              <a
                href={plHref}
                hrefLang="pl"
                aria-current={locale === "pl" ? "true" : undefined}
              >
                PL
              </a>
            </div>
            <nav className="nav__links" aria-label={t.navAria}>
              <a
                href={localePath(locale, "work")}
                aria-current={current === "work" ? "page" : undefined}
              >
                {t.work}
              </a>
              <a
                href={localePath(locale, "about")}
                aria-current={current === "about" ? "page" : undefined}
              >
                {t.about}
              </a>
              <a
                href={localePath(locale, "karo-lab")}
                aria-current={current === "karo-lab" ? "page" : undefined}
              >
                KARO LAB
              </a>
            </nav>
            <a className="btn nav__cta" href="mailto:karolinakielarx@gmail.com">
              {t.email}
            </a>
            <button
              type="button"
              className="burger"
              id="burger"
              aria-label={t.openMenu}
              aria-expanded="false"
              aria-controls="menu"
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
