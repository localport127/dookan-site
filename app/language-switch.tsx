import { routes, type Locale, type PageKey } from "./locale";

export default function LanguageSwitch({locale, page}: {locale: Locale; page: PageKey}) {
  return <span className="dookan-language" role="group" aria-label={locale === "fr" ? "Choix de la langue" : "Choose language"}>
    <a href={routes[page].en} hrefLang="en-CA" lang="en" aria-label="English" aria-current={locale === "en" ? "page" : undefined}>{page === "home" ? "English" : "EN"}</a>
    <a href={routes[page].fr} hrefLang="fr-CA" lang="fr" aria-label="Français" aria-current={locale === "fr" ? "page" : undefined}>{page === "home" ? "Français" : "FR"}</a>
  </span>;
}
