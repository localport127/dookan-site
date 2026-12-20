import TradePage from "./trade-page";
import {routes,type Locale,type PageKey} from "./locale";
type TradeKey = Exclude<PageKey,"home"|"about">;
type Copy = {heading:string;intro:string;details:string};
const content: Record<TradeKey, Record<Locale, Copy>> = {
  exporters: {
    en:{heading:"Export products from Canada",intro:"Canadian producers and manufacturers can contact Dookan Inc to explore international trade opportunities and potential buyer connections.",details:"Tell us your product category, production capacity, target countries, certifications if applicable and preferred shipment terms. Destination-market requirements and commercial feasibility must be assessed before accepting an order."},
    fr:{heading:"Exporter des produits du Canada",intro:"Les producteurs et fabricants canadiens peuvent communiquer avec Dookan Inc pour explorer les occasions de commerce international et établir des liens avec des acheteurs potentiels.",details:"Indiquez-nous votre catégorie de produits, votre capacité de production, les pays ciblés, les certifications applicables et les conditions d’expédition souhaitées. Les exigences du marché de destination et la faisabilité commerciale doivent être évaluées avant d’accepter une commande."}
  },
  exportToCanada: {
    en:{heading:"Export food products to Canada",intro:"International manufacturers and suppliers can contact Dookan Inc to discuss Canadian market entry and potential B2B distribution.",details:"Prepare your product specifications, ingredient lists, packaging details, country of origin, shelf life and indicative pricing. Canadian food import requirements vary by commodity and origin; eligibility, labelling and documentation must be checked before shipment."},
    fr:{heading:"Exporter des produits alimentaires vers le Canada",intro:"Les fabricants et fournisseurs internationaux peuvent communiquer avec Dookan Inc pour discuter de l’accès au marché canadien et des possibilités de distribution B2B.",details:"Préparez les fiches techniques de vos produits, les listes d’ingrédients, les détails d’emballage, le pays d’origine, la durée de conservation et les prix indicatifs. Les exigences canadiennes d’importation des aliments varient selon le produit et son origine. L’admissibilité, l’étiquetage et la documentation doivent être vérifiés avant l’expédition."}
  },
  food: {
    en:{heading:"Food imports and wholesale supply in Canada",intro:"Dookan Inc is a Toronto-based food import business focused on grocery stores, restaurants and wholesale buyers.",details:"Discuss fresh produce, spices, pantry products and other food categories with our team. Availability, pricing and regulatory eligibility are confirmed for each inquiry."},
    fr:{heading:"Importation et distribution alimentaire en gros au Canada",intro:"Dookan Inc est une entreprise d’importation alimentaire de Toronto qui répond aux besoins des épiceries, des restaurants et des acheteurs en gros.",details:"Discutez avec notre équipe de fruits et légumes frais, d’épices, de produits d’épicerie et d’autres catégories alimentaires. La disponibilité, les prix et l’admissibilité réglementaire sont confirmés pour chaque demande."}
  },
};

export default function TradeContent({page,locale}:{page:TradeKey;locale:Locale}) {
  const fr=locale==="fr", {heading,intro,details}=content[page][locale];
  const related = (Object.keys(content) as TradeKey[]).filter(key=>key!==page);
  return <TradePage locale={locale} page={page}>
    <h1>{heading}</h1>
    <p>{intro}</p>
    <h2>{fr?"Par où commencer":"Getting started"}</h2>
    <p>{details}</p>
    <h2>{fr?"Discutons de vos besoins":"Discuss your requirements"}</h2>
    <p><a href="mailto:riaz@dookan.ca">{fr?"Écrivez à Dookan Inc":"Email Dookan Inc"}</a> {fr?"ou":"or"} <a href="tel:+14374274025">{fr?"appelez notre équipe":"call our team"}</a>.</p>
    <nav aria-label={fr?"Services connexes":"Related services"}>{related.map(key=><p key={key}><a href={routes[key][locale]}>{content[key][locale].heading}</a></p>)}</nav>
  </TradePage>;
}
