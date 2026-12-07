export type Locale = "en" | "pl";

export function localePath(locale: Locale, path = ""): string {
  const clean = path.replace(/^\//, "");
  if (locale === "pl") return clean ? `/pl/${clean}` : "/pl";
  return clean ? `/${clean}` : "/";
}

export function alternatePath(locale: Locale, path = ""): string {
  return localePath(locale === "en" ? "pl" : "en", path);
}
