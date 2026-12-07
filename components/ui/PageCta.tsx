import type { Locale } from "@/lib/i18n";

const copy = {
  en: {
    avail: "Available for projects",
    title: "Have a project in mind? Let’s make it happen.",
    email: "Email me",
    talk: "Let’s talk",
  },
  pl: {
    avail: "Dostępna do współpracy",
    title: "Masz pomysł na projekt? Zrealizujmy go razem.",
    email: "Napisz do mnie",
    talk: "Let’s talk.",
  },
} as const;

type Props = {
  locale: Locale;
  /** `cta--page` on inner pages */
  variant?: "home" | "page";
};

/** Shared contact CTA — same markup/classes as legacy for main.js hooks. */
export function PageCta({ locale, variant = "home" }: Props) {
  const t = copy[locale];
  const sectionClass = variant === "page" ? "cta cta--page" : "cta";

  return (
    <section className={sectionClass} id="contact">
      <div className="hero__bg" aria-hidden="true">
        <i className="blob blob--red" />
        <i className="blob blob--gold" />
        <i className="blob blob--pink" />
        <i className="blob blob--orange" style={{ left: "20%", top: "30%" }} />
      </div>
      <div className="hero__grain" aria-hidden="true" />
      <div className="cta__card reveal">
        <div className="portrait">
          <img
            width={1000}
            height={1355}
            src="/assets/img/portrait.webp"
            srcSet="/assets/img/portrait-480.webp 480w, /assets/img/portrait-800.webp 800w, /assets/img/portrait.webp 1000w"
            sizes="(max-width:720px) 42vw, 280px"
            alt="Karolina Kielar"
            loading="lazy"
          />
          <span>Karo</span>
        </div>
        <div className="cta__text">
          <span className="avail--chip">
            <i className="dot" />
            {t.avail}
          </span>
          <h2>{t.title}</h2>
          <a
            className="btn btn--dark"
            href="mailto:karolinakielarx@gmail.com"
            style={{ padding: "0 28px" }}
          >
            {t.email}
          </a>
        </div>
      </div>
      <div className="cta__wrap">
        <div className="big reveal-fade" aria-hidden="true">
          <span>Let’s&nbsp;</span>
          <span>talk</span>
          <span>.</span>
        </div>
        <h2 className="sr-only">{t.talk}</h2>
      </div>
    </section>
  );
}
