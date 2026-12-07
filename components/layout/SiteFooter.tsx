import { localePath, type Locale } from "@/lib/i18n";

const copy = {
  en: {
    sitemap: "Sitemap",
    home: "Home",
    services: "Services",
    work: "Work",
    about: "About me",
    process: "Process",
    contact: "Contact",
    contactLbl: "Contact",
    follow: "Follow",
    based: "Based in",
    basedVal: "Kraków, Poland",
    privacy: "Privacy & Cookies",
  },
  pl: {
    sitemap: "Mapa strony",
    home: "Start",
    services: "Usługi",
    work: "Projekty",
    about: "O mnie",
    process: "Proces",
    contact: "Kontakt",
    contactLbl: "Kontakt",
    follow: "Obserwuj",
    based: "Siedziba",
    basedVal: "Kraków, Polska",
    privacy: "Prywatność i cookies",
  },
} as const;

type Props = { locale: Locale };

export function SiteFooter({ locale }: Props) {
  const t = copy[locale];
  const home = localePath(locale);
  const hash = (id: string) =>
    locale === "en" ? `/#${id}` : `/pl/#${id}`;

  return (
    <footer className="footer">
      <div className="footer__in">
        <div>
          <span className="lbl">{t.sitemap}</span>
          <nav
            className="footer__site"
            aria-label="Footer"
            style={{ marginTop: 12 }}
          >
            <a href={home}>{t.home}</a>
            <a href={hash("services")}>{t.services}</a>
            <a href={localePath(locale, "work")}>{t.work}</a>
            <a href={localePath(locale, "about")}>{t.about}</a>
            <a href={localePath(locale, "karo-lab")}>KARO LAB</a>
            <a href={hash("process")}>{t.process}</a>
            <a href="#contact">{t.contact}</a>
          </nav>
        </div>
        <div className="col">
          <span className="lbl">{t.contactLbl}</span>
          <a href="mailto:karolinakielarx@gmail.com">
            karolinakielarx@gmail.com
          </a>
        </div>
        <div className="col">
          <span className="lbl">{t.follow}</span>
          <div className="soc">
            <a
              href="https://www.instagram.com/karolaelar/"
              target="_blank"
              rel="noopener"
              aria-label="Instagram"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fff"
                strokeWidth="2"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle
                  cx="17.4"
                  cy="6.6"
                  r="1.1"
                  fill="#fff"
                  stroke="none"
                />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/karolinakielar"
              target="_blank"
              rel="noopener"
              aria-label="LinkedIn"
            >
              <svg viewBox="0 0 24 24" fill="#fff">
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
              </svg>
            </a>
            <a
              href="https://www.tiktok.com/@karolaelar"
              target="_blank"
              rel="noopener"
              aria-label="TikTok"
            >
              <svg viewBox="0 0 24 24" fill="#fff">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
              </svg>
            </a>
          </div>
        </div>
        <div className="col">
          <span className="lbl">{t.based}</span>
          {t.basedVal}
        </div>
      </div>
      <div className="footer__bot">
        <span>© 2026 Karolina Kielar-Gąsiorowska</span>
        <a href={localePath(locale, "privacy")}>{t.privacy}</a>
      </div>
    </footer>
  );
}
