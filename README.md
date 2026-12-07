# karolinakielar.com

Portfolio site for Karolina Kielar — Next.js App Router shell over localized HTML content.

## Stack

- **Next.js 16** (App Router) + React 19
- Localized HTML fragments in `content/{en,pl}/`
- Global CSS in `styles/` (migrated from the static site)
- Client interactions in `public/js/` (`main.js`, `lab.js`)

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Polish: `/pl`.

## Structure

```
app/                 # routes, root layout, sitemap/robots
components/
  layout/            # SiteShell, header, footer, menu, scripts
  home/              # intro gate + KARO curtain
  content/           # HtmlFragment (legacy HTML)
  lab/               # LabModal
  seo/               # JsonLd
  i18n/              # HtmlLangSync
lib/
  config.ts          # SITE_URL, case slugs, analytics ids
  i18n.ts            # Locale helpers
  content.ts         # read HTML from content/
  seo/               # meta copy + Metadata builders
content/{en,pl}/     # page & case HTML
styles/              # global.css, pages.css, cases.css
public/assets|js/    # images, fonts, legacy scripts
_legacy/             # archived static site (do not import)
```

## Content workflow

1. Edit HTML under `content/en` or `content/pl`.
2. Keep asset URLs rooted at `/assets/...`.
3. Chrome (nav/footer) lives in React — don’t duplicate it in the fragments.

## Scripts

| Command        | What              |
|----------------|-------------------|
| `npm run dev`  | Dev server        |
| `npm run build`| Production build  |
| `npm run start`| Serve build       |
| `npm run lint` | ESLint            |
