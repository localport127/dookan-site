import { french } from "./fr-dictionary";
export type Locale = "en" | "fr";
export type PageKey = "home" | "about" | "exporters" | "exportToCanada" | "food" | "exportGuide" | "importGuide";
export const routes: Record<PageKey, Record<Locale, string>> = {
  home: {en: "/", fr: "/fr/"},
  about: {en: "/about/", fr: "/fr/about/"},
  exporters: {en: "/canadian-exporters/", fr: "/fr/canadian-exporters/"},
  exportToCanada: {en: "/export-to-canada/", fr: "/fr/export-to-canada/"},
  exportGuide: {en: "/canadian-export-guide/", fr: "/fr/canadian-export-guide/"},
  importGuide: {en: "/canada-food-import-guide/", fr: "/fr/canada-food-import-guide/"},
  food: {en: "/food-import-canada/", fr: "/fr/food-import-canada/"},
};
export function translate(locale: Locale, value: string) {
  return locale === "fr" ? french[value] ?? value : value;
}
export function localPath(locale: Locale, href: string): string {
  const [path, hash] = href.split("#");
  const normalized = path.endsWith("/") ? path : path + "/";
  const entry = Object.values(routes).find(route => route.en === normalized);
  return (entry?.[locale] ?? href) + (entry && hash ? "#" + hash : "");
}
