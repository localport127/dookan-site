import type { ReactNode } from "react";
import styles from "./trade-page.module.css";
import {routes, type Locale, type PageKey} from "./locale";
import LanguageSwitch from "./language-switch";

export default function TradePage({children,locale,page}:{children:ReactNode;locale:Locale;page:PageKey}) {
  const fr = locale === "fr", home = routes.home[locale];
  return <div className={styles.page}>
    <header className={styles.header}><div className={styles.bar}>
      <a href={home} className={styles.brand}><img src="/logo.png" alt="Dookan Inc" width="44" height="44"/><span><strong>DOOKAN INC</strong><small>{fr?"De la source aux marchés mondiaux":"From Source to Global Markets"}</small></span></a>
      <nav aria-label={fr?"Navigation principale":"Main navigation"} className={styles.nav}>
        <LanguageSwitch locale={locale} page={page}/>
        <a href={routes.exportToCanada[locale]}>{fr?"Importer au Canada":"Import to Canada"}</a>
        <a href={routes.exporters[locale]}>{fr?"Exporter du Canada":"Export from Canada"}</a>
        <a href={home+"#services"}>Services</a>
        <a href={home+"#products"}>{fr?"Produits":"Products"}</a>
        <a href={home+"#compliance"}>{fr?"Conformité":"Compliance"}</a>
        <a href={home+"#contact"}>{fr?"Nous joindre":"Contact"}</a>
        <a href={routes.about[locale]}>{fr?"À propos":"About"}</a>
      </nav>
    </div></header>
    <main className={styles.main}>
      {children}
      <section className={styles.cta}>
        <h2>{fr?"Présentez-nous votre projet commercial":"Start your business inquiry"}</h2>
        <p>{fr?"Décrivez vos produits, les quantités et votre marché cible.":"Tell us about your products, quantities and target market."}</p>
        <a className={styles.button} href={home+"#contact"}>{fr?"Demander une soumission":"Request a Quote"}</a>
        <a className={styles.secondary} href="mailto:riaz@dookan.ca">{fr?"Écrivez-nous par courriel":"Email Us"}</a>
      </section>
    </main>
    <footer className={styles.footer}>© {new Date().getFullYear()} DOOKAN INC. {fr?"Tous droits réservés.":"All rights reserved."}</footer>
    <a className={styles.chat} href="https://wa.me/14374274025" target="_blank" rel="noreferrer">WhatsApp</a>
  </div>;
}
