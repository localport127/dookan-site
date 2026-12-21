import type { ReactNode } from "react";
import type { Locale } from "./locale";
import { routes } from "./locale";
export default function SiteLayout({children,locale}: {children:ReactNode;locale:Locale}) {
  const fr = locale === "fr";
  return <html lang={fr ? "fr-CA" : "en-CA"}>
    <body style={{margin:0,fontFamily:"Arial, sans-serif"}}>
      {children}
      <footer className="dookan-trade-footer">
        <nav aria-label={fr ? "Services commerciaux" : "Trade services"}>
          <a href={routes.food[locale]}>{fr ? "Importation alimentaire" : "Food imports"}</a>
          <a href={routes.exportToCanada[locale]}>{fr ? "Exporter vers le Canada" : "Export to Canada"}</a>
          <a href={routes.exporters[locale]}>{fr ? "Exporter du Canada" : "Export from Canada"}</a>
          <a href={routes.exportGuide[locale]}>{fr ? "Guide d’exportation canadien" : "Canadian export guide"}</a>
          <a href={routes.importGuide[locale]}>{fr ? "Guide d’importation alimentaire" : "Food import guide"}</a>
          <a href={routes.enquiry[locale]}>{fr ? "Demande commerciale" : "Business enquiry"}</a>
          <a href={routes.about[locale]}>{fr ? "À propos" : "About"}</a>
        </nav>
      </footer>
    </body>
  </html>;
}
