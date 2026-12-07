export const SITE_URL = "https://karolinakielar.com";
export const OG_IMAGE = `${SITE_URL}/assets/img/og.jpg`;
export const UMAMI_WEBSITE_ID = "d01cc61d-df58-4958-9f19-0a2c645e4407";

export const CASE_SLUGS = [
  "chemence",
  "deer-design",
  "ft-alternatives",
  "ktis",
  "monsoon",
  "partners",
  "rapala",
  "zielony-parapet",
] as const;

export type CaseSlug = (typeof CASE_SLUGS)[number];
