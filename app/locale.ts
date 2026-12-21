import { french } from "./fr-dictionary";
export type Locale = "en" | "fr";
export type PageKey = "businessAdmin" | "enquiry" | "home" | "about" | "exporters" | "exportToCanada" | "food" | "exportGuide" | "importGuide" | "produce" | "pantry" | "beverages" | "usa" | "bangladesh" | "india" | "philippines" | "uk" | "uae" | "saudi" | "eu";
export const routes: Record<PageKey, Record<Locale, string>> = {
  businessAdmin: {en:"/business-admin/",fr:"/fr/business-admin/"},
  enquiry: {en: "/enquiry/", fr: "/fr/enquiry/"},
  produce: {en: "/fresh-produce-trade/", fr: "/fr/fresh-produce-trade/"},
  pantry: {en: "/spices-grains-trade/", fr: "/fr/spices-grains-trade/"},
  beverages: {en: "/non-alcoholic-beverages-trade/", fr: "/fr/non-alcoholic-beverages-trade/"},
  usa: {en: "/canada-us-trade/", fr: "/fr/canada-us-trade/"},
  bangladesh: {en: "/canada-bangladesh-trade/", fr: "/fr/canada-bangladesh-trade/"},
  india: {en: "/canada-india-trade/", fr: "/fr/canada-india-trade/"},
  philippines: {en: "/canada-philippines-trade/", fr: "/fr/canada-philippines-trade/"},
  uk: {en: "/canada-uk-trade/", fr: "/fr/canada-uk-trade/"},
  uae: {en: "/canada-uae-trade/", fr: "/fr/canada-uae-trade/"},
  saudi: {en: "/canada-saudi-arabia-trade/", fr: "/fr/canada-saudi-arabia-trade/"},
  eu: {en: "/canada-eu-trade/", fr: "/fr/canada-eu-trade/"},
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

export const marketLinks: {key: PageKey; en: string; fr: string}[] = [
  {
    "key": "usa",
    "en": "United States",
    "fr": "États-Unis"
  },
  {
    "key": "bangladesh",
    "en": "Bangladesh",
    "fr": "Bangladesh"
  },
  {
    "key": "india",
    "en": "India",
    "fr": "Inde"
  },
  {
    "key": "philippines",
    "en": "Philippines",
    "fr": "Philippines"
  },
  {
    "key": "uk",
    "en": "United Kingdom",
    "fr": "Royaume-Uni"
  },
  {
    "key": "uae",
    "en": "United Arab Emirates",
    "fr": "Émirats arabes unis"
  },
  {
    "key": "saudi",
    "en": "Saudi Arabia",
    "fr": "Arabie saoudite"
  },
  {
    "key": "eu",
    "en": "European Union",
    "fr": "Union européenne"
  }
];
