import {marketMetadata} from "./market-metadata";
import type {Metadata} from "next";
import {routes, type Locale, type PageKey} from "./locale";

const base = "https://dookan.ca";
const copy: Record<PageKey, Record<Locale, {title:string; description:string}>> = {
  ...marketMetadata,
  businessAdmin:{en:{title:"Dookan staff access",description:"Restricted staff access."},fr:{title:"Accès du personnel Dookan",description:"Accès réservé au personnel."}},
  enquiry: {en:{title:"Business Enquiry | Dookan Inc",description:"Send a verified business enquiry to Dookan Inc."},fr:{title:"Demande commerciale | Dookan Inc",description:"Envoyez une demande commerciale vérifiée à Dookan Inc."}},
  produce: {
    en: {"title": "Fresh Fruit & Vegetable Import and Export | Dookan Inc", "description": "Discuss wholesale fresh fruit and vegetable sourcing, Canadian exports and international supplier offers with Dookan Inc in Toronto."},
    fr: {"title": "Import-export de fruits et légumes frais | Dookan Inc", "description": "Discutez de l’approvisionnement en fruits et légumes frais, des exportations canadiennes et des offres de fournisseurs avec Dookan Inc à Toronto."},
  },
  pantry: {
    en: {"title": "Spices, Grains & Pantry Food Import and Export | Dookan Inc", "description": "Trade inquiries for bulk spices, rice, pulses, grains and shelf-stable pantry foods: Canadian buyers, exporters and international suppliers."},
    fr: {"title": "Import-export d’épices, céréales et produits d’épicerie | Dookan Inc", "description": "Demandes commerciales pour épices, riz, légumineuses, céréales et produits d’épicerie de longue conservation au Canada et à l’international."},
  },
  beverages: {
    en: {"title": "Non-Alcoholic Beverage Import and Export | Dookan Inc Canada", "description": "Connect with Dookan Inc about non-alcoholic beverage wholesale inquiries, supplier offers and Canadian export opportunities."},
    fr: {"title": "Import-export de boissons non alcoolisées | Dookan Inc Canada", "description": "Communiquez avec Dookan Inc pour les demandes de boissons non alcoolisées en gros, les offres de fournisseurs et les possibilités d’exportation canadiennes."},
  },
  home: {
    en: {title:"DOOKAN INC | Canadian Import & Export | International Trade",description:"Dookan Inc connects food buyers and suppliers in Toronto and worldwide for food imports into Canada, Canadian exports and wholesale distribution."},
    fr: {title:"DOOKAN INC | Import-export au Canada | Commerce international",description:"Dookan Inc relie acheteurs et fournisseurs à Toronto et dans le monde entier pour l’importation alimentaire au Canada, l’exportation canadienne et la distribution en gros."}
  },
  about: {
    en: {title:"About Dookan Inc | Canadian Import & Export Company",description:"Learn about Dookan Inc, a Canada-based import and export partner focused on food trade, sourcing, compliance and wholesale supply."},
    fr: {title:"À propos de Dookan Inc | Entreprise canadienne d’import-export",description:"Découvrez Dookan Inc, votre partenaire canadien en importation et exportation, commerce alimentaire, approvisionnement, conformité et distribution en gros."}
  },
  exporters: {
    en: {title:"Canadian Export Company | Export Products from Canada | Dookan Inc",description:"Canadian producers and manufacturers can contact Dookan Inc to explore export markets, discuss their products and connect with international buyers."},
    fr: {title:"Exporter du Canada | Fabricants et producteurs | Dookan Inc",description:"Producteurs et fabricants canadiens, communiquez avec Dookan Inc pour explorer les marchés d’exportation, présenter vos produits et rejoindre des acheteurs internationaux."}
  },
  exportToCanada: {
    en: {title:"Export to Canada | International Food Suppliers | Dookan Inc",description:"Want to export food to Canada? Contact Dookan Inc in Toronto to discuss your products, Canadian market entry and wholesale distribution."},
    fr: {title:"Exporter vers le Canada | Fournisseurs alimentaires | Dookan Inc",description:"Vous souhaitez exporter des aliments vers le Canada? Communiquez avec Dookan Inc à Toronto pour discuter de vos produits, de l’accès au marché canadien et de la distribution en gros."}
  },
  exportGuide: {
    en: {title:"How to Export from Canada | Export Readiness Guide | Dookan Inc",description:"A practical export checklist for Canadian food producers and manufacturers: market selection, product specifications, pricing, documents and buyer inquiries."},
    fr: {title:"Comment exporter du Canada | Guide de préparation | Dookan Inc",description:"Liste de vérification pour les producteurs et fabricants canadiens : marchés, fiches techniques, prix, documents et demandes d’acheteurs."}
  },
  importGuide: {
    en: {title:"How to Export Food to Canada | Import Requirements Guide | Dookan Inc",description:"Prepare an international food shipment into Canada: product eligibility, CFIA requirements, supplier documentation, labelling and delivery planning."},
    fr: {title:"Comment exporter des aliments vers le Canada | Guide d’importation | Dookan Inc",description:"Préparez une expédition alimentaire au Canada : admissibilité, exigences de l’ACIA, documents du fournisseur, étiquetage et livraison."}
  },
  food: {
    en: {title:"Food Importer & Wholesale Supplier Toronto | Dookan Inc",description:"Dookan Inc is a Toronto food importer. Contact us about wholesale food supply for grocery stores, restaurants and distributors in Canada."},
    fr: {title:"Importation alimentaire au Canada | Distribution en gros | Dookan Inc",description:"Dookan Inc est un importateur alimentaire de Toronto. Communiquez avec nous pour l’approvisionnement en gros des épiceries, restaurants et distributeurs au Canada."}
  },
};

export const baseMetadata: Metadata = {
  metadataBase: new URL(base),
  robots: {index:true,follow:true,googleBot:{index:true,follow:true,"max-image-preview":"large","max-snippet":-1,"max-video-preview":-1}},
};

export function pageMetadata(page: PageKey, locale: Locale): Metadata {
  const {title,description} = copy[page][locale];
  const en = base + routes[page].en, fr = base + routes[page].fr;
  const url = base + routes[page][locale];
  return {
    ...baseMetadata,
    title,description,
    alternates:{canonical:url,languages:{en,"en-CA":en,fr,"fr-CA":fr,"x-default":en}},
    openGraph:{title,description,url,siteName:"DOOKAN INC",locale:locale==="fr"?"fr_CA":"en_CA",alternateLocale:[locale==="fr"?"en_CA":"fr_CA"],type:"website",images:[{url:"/trade-hero.webp",alt:"DOOKAN INC — International trade"}]},
    twitter:{card:"summary_large_image",title,description,images:["/trade-hero.webp"]},
    ...(page==="home" ? {keywords: locale==="fr"?["Dookan Inc","exporter du Canada","exporter vers le Canada","importateur alimentaire Canada","commerce international","grossiste alimentaire Toronto"]:["DOOKAN INC","food importer Canada","Toronto food importer","fresh vegetable importer Canada","fish and seafood importer Canada","Bangladeshi food importer Canada","grocery wholesale supplier Toronto","restaurant food supplier Canada","export to Canada","export from Canada","Canadian import export company"]}:{}),
  };
}
