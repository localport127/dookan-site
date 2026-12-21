import type { ReactNode } from "react";
import styles from "./trade-page.module.css";
import {routes, type Locale, type PageKey} from "./locale";
import SiteHeader from "./site-header";

export default function TradePage({children,locale,page}:{children:ReactNode;locale:Locale;page:PageKey}) {
  const fr = locale === "fr", home = routes.home[locale];
  return <div className={styles.page}>
    <SiteHeader locale={locale} page={page}/>
    <main className={styles.main}>
      {children}
      <section className={styles.cta}>
        <h2>{fr?"Présentez-nous votre projet commercial":"Start your business inquiry"}</h2>
        <p>{fr?"Décrivez vos produits, les quantités et votre marché cible.":"Tell us about your products, quantities and target market."}</p>
        <a className={styles.button} href={routes.enquiry[locale]}>{fr?"Demander une soumission":"Request a Quote"}</a>
        <a className={styles.secondary} href="mailto:riaz@dookan.ca">{fr?"Écrivez-nous par courriel":"Email Us"}</a>
      </section>
    </main>
    <footer className={styles.footer}>© {new Date().getFullYear()} DOOKAN INC. {fr?"Tous droits réservés.":"All rights reserved."}</footer>
    <a className={styles.chat} href="https://wa.me/14374274025" target="_blank" rel="noreferrer">WhatsApp</a>
  </div>;
}
