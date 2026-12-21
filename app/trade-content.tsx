import {marketContent} from "./market-content";
import TradePage from "./trade-page";
import styles from "./trade-page.module.css";
import {routes,marketLinks,type Locale,type PageKey} from "./locale";
type TradeKey = Exclude<PageKey,"home"|"about"|"enquiry"|"businessAdmin">;
type Block = {title:string; text:string};
type Source = {label:string; url:string};
type Copy = {
  heading:string; intro:string; sections:Block[]; checklistTitle:string; checklist:string[];
  questions:Block[]; sources?:Source[]; cta:string;
};
const official = {
  en: {
    export:{label:"Trade Commissioner Service — Export readiness",url:"https://www.tradecommissioner.gc.ca/en/step-by-step-guide-exporting/is-your-business-ready.html"},
    food:{label:"Canadian Food Inspection Agency — Food-specific import requirements",url:"https://inspection.canada.ca/en/importing-food-plants-animals/food-imports/food-specific-requirements"},
    airs:{label:"CFIA — Automated Import Reference System (AIRS)",url:"https://inspection.canada.ca/en/importing-food-plants-animals/airs"},
  },
  fr: {
    export:{label:"Service des délégués commerciaux — Votre entreprise est-elle prête?",url:"https://www.deleguescommerciaux.gc.ca/fr/guide-pas-a-pas-exportation/votre-entreprise-est-elle-prete.html"},
    food:{label:"Agence canadienne d’inspection des aliments — Exigences propres aux denrées",url:"https://inspection.canada.ca/fr/importation-aliments-vegetaux-ou-animaux/importation-daliments/exigences-propres-certaines-denrees"},
    airs:{label:"ACIA — Système automatisé de référence à l’importation (SARI)",url:"https://inspection.canada.ca/fr/importation-aliments-vegetaux-ou-animaux/sari"},
  },
};
const content: Record<TradeKey, Record<Locale, Copy>> = {
  ...marketContent,
  produce: {
    en:{
  "heading": "Fresh fruits and vegetables: Canadian import and export opportunities",
  "intro": "Dookan Inc invites growers, produce exporters and wholesale buyers to discuss fresh fruit and vegetable trade into and out of Canada. Share your seasonal availability or purchasing needs so we can assess the opportunity.",
  "sections": [
    {
      "title": "For growers and exporters",
      "text": "Present the variety, grade, origin, growing season, harvest schedule and expected weekly volume. A Canadian grower exploring export markets can also describe existing packing capacity and the destination markets of interest."
    },
    {
      "title": "For Canadian produce buyers",
      "text": "Tell us which fruits or vegetables you need, your expected cases per week, pack format and receiving location. For a recurring order, explain your preferred delivery days and acceptable seasonal alternatives."
    },
    {
      "title": "Plan for freshness along the route",
      "text": "Before agreeing to a shipment, discuss harvest-to-delivery timing, packaging, temperature needs and how parties will handle quality differences upon arrival. Check the applicable import requirements for the exact product and origin before dispatch."
    }
  ],
  "checklistTitle": "Prepare your produce inquiry",
  "checklist": [
    "Commodity, variety, grade and country of origin",
    "Seasonal availability and weekly volumes",
    "Carton sizes, pallet configuration and quality specifications",
    "Storage temperature and proposed transport",
    "Indicative price and delivery destination"
  ],
  "questions": [
    {
      "title": "Can I offer Canadian-grown produce for export?",
      "text": "Yes. Tell us what you grow, your season and packing capacity. Market suitability and buyer interest need to be assessed before any sale."
    },
    {
      "title": "Can I request a recurring produce supply?",
      "text": "Yes. Share your products, weekly requirements and receiving location. Availability, pricing and delivery terms are confirmed for each opportunity."
    }
  ],
  "cta": "Discuss a fresh produce opportunity"
},
    fr:{
  "heading": "Fruits et légumes frais : importation et exportation au Canada",
  "intro": "Dookan Inc invite les producteurs, exportateurs et acheteurs en gros à discuter du commerce de fruits et légumes frais vers le Canada et à partir du Canada. Présentez vos disponibilités saisonnières ou vos besoins d’achat afin que nous puissions évaluer le projet.",
  "sections": [
    {
      "title": "Pour les producteurs et exportateurs",
      "text": "Précisez la variété, la catégorie, l’origine, la saison de culture, le calendrier des récoltes et le volume hebdomadaire prévu. Les producteurs canadiens qui souhaitent exporter peuvent aussi présenter leur capacité de conditionnement et les marchés visés."
    },
    {
      "title": "Pour les acheteurs canadiens",
      "text": "Indiquez les fruits ou légumes recherchés, le nombre de caisses par semaine, le format et le lieu de réception. Pour des commandes récurrentes, précisez les jours de livraison souhaités et les produits saisonniers de remplacement acceptables."
    },
    {
      "title": "Préserver la fraîcheur durant le transport",
      "text": "Avant de convenir d’une expédition, discutez du délai entre la récolte et la livraison, du conditionnement, de la température et du traitement des écarts de qualité à la réception. Vérifiez les exigences d’importation propres au produit et à son origine avant l’envoi."
    }
  ],
  "checklistTitle": "Préparez votre demande de fruits et légumes",
  "checklist": [
    "Produit, variété, catégorie et pays d’origine",
    "Disponibilité saisonnière et volumes hebdomadaires",
    "Formats des caisses, palettes et critères de qualité",
    "Température de stockage et transport envisagé",
    "Prix indicatif et destination"
  ],
  "questions": [
    {
      "title": "Puis-je offrir des fruits et légumes cultivés au Canada pour l’exportation?",
      "text": "Oui. Présentez vos cultures, votre saison et votre capacité de conditionnement. Il faut évaluer les marchés et l’intérêt des acheteurs avant toute vente."
    },
    {
      "title": "Puis-je demander un approvisionnement régulier?",
      "text": "Oui. Indiquez les produits, vos besoins hebdomadaires et le lieu de réception. La disponibilité, les prix et les conditions de livraison sont confirmés pour chaque projet."
    }
  ],
  "cta": "Discutez d’un projet de fruits et légumes frais"
},
  },
  pantry: {
    en:{
  "heading": "Spices, grains and pantry foods: international trade",
  "intro": "Dookan Inc welcomes commercial inquiries for spices, grains and shelf-stable pantry products from Canadian buyers and suppliers worldwide. We also invite Canadian producers to present export-ready offers for these categories.",
  "sections": [
    {
      "title": "Match the product to the buyer",
      "text": "For rice and grains, specify variety, grade, origin and intended use. For spices, distinguish whole, ground and blended products and provide the ingredients where relevant. For packaged pantry foods, explain the target retail or foodservice format."
    },
    {
      "title": "Compare bulk and retail offers",
      "text": "Buyers can identify case sizes, expected turnover, packaging language and storage space. Suppliers should explain minimum order quantities, manufacturing lead time, shelf life and whether private-label packaging is available. Confirm all commercial terms before production."
    },
    {
      "title": "Review quality and documentation",
      "text": "Share the product specification, available quality reports, lot identification and storage recommendations. For international shipments, review the exact product’s applicable import requirements and packaging before committing to inventory."
    }
  ],
  "checklistTitle": "Information for a dry goods quotation",
  "checklist": [
    "Product, variety, grade, ingredients and origin",
    "Bulk bag or retail pack sizes and carton count",
    "Minimum order and monthly supply or demand",
    "Shelf life, storage conditions and quality documents",
    "Target pricing, currency and delivery destination"
  ],
  "questions": [
    {
      "title": "Can I offer bulk rice, pulses or spices?",
      "text": "Yes. Include the product specification, origin, packing and minimum order. We evaluate each offer for commercial suitability."
    },
    {
      "title": "Do you list live stock and wholesale prices?",
      "text": "No. This page is for business inquiries. Request a quotation to discuss availability, price and delivery arrangements."
    }
  ],
  "cta": "Discuss a spices or grains trade inquiry"
},
    fr:{
  "heading": "Épices, céréales et produits d’épicerie : commerce international",
  "intro": "Dookan Inc accueille les demandes commerciales d’acheteurs canadiens et de fournisseurs internationaux concernant les épices, céréales et produits d’épicerie de longue conservation. Nous invitons aussi les producteurs canadiens à présenter leurs offres destinées à l’exportation.",
  "sections": [
    {
      "title": "Adapter le produit aux besoins de l’acheteur",
      "text": "Pour le riz et les céréales, précisez la variété, la catégorie, l’origine et l’utilisation prévue. Pour les épices, distinguez les produits entiers, moulus et les mélanges; fournissez les ingrédients le cas échéant. Pour les aliments emballés, précisez le format destiné au commerce de détail ou à la restauration."
    },
    {
      "title": "Comparer les offres en vrac et au détail",
      "text": "Les acheteurs peuvent indiquer les formats des caisses, la rotation prévue des stocks, la langue de l’emballage et l’espace de stockage. Les fournisseurs devraient préciser la commande minimale, le délai de fabrication, la durée de conservation et la possibilité d’un emballage sous marque privée. Confirmez les conditions avant la production."
    },
    {
      "title": "Examiner la qualité et les documents",
      "text": "Transmettez les fiches techniques, rapports de qualité disponibles, codes de lots et recommandations de stockage. Pour les expéditions internationales, vérifiez les exigences d’importation et l’emballage du produit précis avant de vous engager sur les stocks."
    }
  ],
  "checklistTitle": "Renseignements pour une soumission de produits secs",
  "checklist": [
    "Produit, variété, catégorie, ingrédients et origine",
    "Formats en vrac ou au détail et nombre d’unités par caisse",
    "Commande minimale et offre ou demande mensuelle",
    "Durée de conservation, stockage et documents de qualité",
    "Prix visé, devise et destination"
  ],
  "questions": [
    {
      "title": "Puis-je offrir du riz, des légumineuses ou des épices en vrac?",
      "text": "Oui. Indiquez les caractéristiques, l’origine, le conditionnement et la quantité minimale. Nous évaluons la pertinence commerciale de chaque offre."
    },
    {
      "title": "Les stocks et les prix de gros sont-ils affichés en temps réel?",
      "text": "Non. Cette page est destinée aux demandes professionnelles. Demandez une soumission pour discuter de la disponibilité, du prix et de la livraison."
    }
  ],
  "cta": "Discutez d’un projet d’épices ou de céréales"
},
  },
  beverages: {
    en:{
  "heading": "Non-alcoholic beverage import and export opportunities",
  "intro": "Dookan Inc invites beverage manufacturers, international suppliers and Canadian wholesale buyers to discuss juices, soft drinks and other non-alcoholic beverages. Start by presenting the product and intended channel.",
  "sections": [
    {
      "title": "Present a beverage offer",
      "text": "Identify beverage type, ingredients, flavour range, package material, unit volume and case count. Share package photos, production capacity, minimum orders and whether you can supply a repeatable commercial quantity."
    },
    {
      "title": "Plan Canadian market entry",
      "text": "Explain whether the offer targets independent grocery stores, restaurants or distributors. A useful discussion includes shelf life at delivery, storage needs and packaging suitability. Before printing labels or shipping internationally, check the product-specific Canadian requirements and any applicable provincial packaging arrangements."
    },
    {
      "title": "Explore exports from Canada",
      "text": "Canadian beverage manufacturers can describe the products they wish to offer overseas, the markets they are considering, export pack formats and transport conditions. We can discuss the commercial opportunity without promising a buyer or shipment."
    }
  ],
  "checklistTitle": "Prepare your beverage inquiry",
  "checklist": [
    "Beverage type, ingredients, package photos and origin",
    "Unit size, units per case and pallet configuration",
    "Minimum order, capacity and lead time",
    "Shelf life and storage conditions",
    "Wholesale or export prices and target distribution channel"
  ],
  "questions": [
    {
      "title": "Can a foreign beverage manufacturer contact Dookan?",
      "text": "Yes. Send your product details and commercial offer for assessment. Product requirements and buyer interest must be reviewed before an order."
    },
    {
      "title": "Can Canadian brands discuss overseas distribution?",
      "text": "Yes. Present your production capacity, target markets and packaging options. We can explore potential supply opportunities subject to commercial agreement."
    }
  ],
  "cta": "Discuss a beverage trade opportunity"
},
    fr:{
  "heading": "Importation et exportation de boissons non alcoolisées",
  "intro": "Dookan Inc invite les fabricants de boissons, fournisseurs étrangers et acheteurs canadiens en gros à discuter des jus, boissons gazeuses et autres boissons non alcoolisées. Présentez d’abord le produit et le canal de distribution visé.",
  "sections": [
    {
      "title": "Présenter une offre de boissons",
      "text": "Indiquez le type de boisson, les ingrédients, les saveurs, le matériau de l’emballage, le volume unitaire et le nombre d’unités par caisse. Transmettez des photos, la capacité de production, les quantités minimales et les possibilités d’approvisionnement régulier."
    },
    {
      "title": "Préparer l’accès au marché canadien",
      "text": "Précisez si l’offre vise les épiceries indépendantes, les restaurants ou les distributeurs. Discutez de la durée de conservation restante à la livraison, des conditions de stockage et des emballages. Avant d’imprimer les étiquettes ou d’expédier des produits, vérifiez les exigences canadiennes propres au produit ainsi que les dispositions provinciales applicables aux emballages."
    },
    {
      "title": "Explorer les exportations canadiennes",
      "text": "Les fabricants canadiens de boissons peuvent présenter leurs produits destinés à l’étranger, les marchés visés, les formats d’exportation et les conditions de transport. Nous pouvons examiner les possibilités commerciales sans garantir un acheteur ni une expédition."
    }
  ],
  "checklistTitle": "Préparez votre demande de boissons",
  "checklist": [
    "Type de boisson, ingrédients, photos et origine",
    "Volume unitaire, unités par caisse et palettes",
    "Commande minimale, capacité et délai",
    "Durée de conservation et conditions de stockage",
    "Prix de gros ou d’exportation et canal de distribution visé"
  ],
  "questions": [
    {
      "title": "Un fabricant étranger de boissons peut-il communiquer avec Dookan?",
      "text": "Oui. Transmettez les caractéristiques et votre offre commerciale pour évaluation. Les exigences propres au produit et l’intérêt des acheteurs doivent être examinés avant une commande."
    },
    {
      "title": "Les marques canadiennes peuvent-elles discuter d’une distribution à l’étranger?",
      "text": "Oui. Présentez votre capacité de production, vos marchés cibles et vos emballages. Nous pouvons explorer des possibilités d’approvisionnement sous réserve d’un accord commercial."
    }
  ],
  "cta": "Discutez d’un projet commercial de boissons"
},
  },
  exporters: {
    en:{
      heading:"Export Canadian products to international markets",
      intro:"Dookan Inc is a Toronto-based Canadian import and export company. We invite Canadian food producers, processors, manufacturers and wholesalers to discuss overseas buyer opportunities and practical routes to international markets.",
      sections:[
        {title:"Who we work with",text:"We welcome inquiries from Canadian agricultural producers, food manufacturers and suppliers with a consistent commercial offer. Tell us which goods you can supply, whether you offer bulk or retail-ready packaging, and the markets you want to explore. Our initial focus is food and related consumer products; other opportunities can be assessed individually."},
        {title:"From a product offer to an export opportunity",text:"An export discussion starts with specifications, available volume and a competitive offer. We assess whether the product and destination are commercially compatible, then discuss sourcing, potential buyer introductions and shipment planning. A sale depends on buyer demand, mutually agreed terms and the applicable requirements in each destination."},
        {title:"Build a sustainable supply relationship",text:"International buyers need reliable quantities, consistent quality, clear product documents and realistic lead times. Preparing a repeatable supply plan is often more useful than presenting a one-off low price. We encourage producers to identify seasonal capacity, minimum orders and the packaging formats they can actually deliver."},
      ],
      checklistTitle:"What Canadian suppliers should send us",
      checklist:["Company name and Canadian production or sourcing location","Product catalogue, specifications, country of origin and available certifications","Pack sizes, minimum order, monthly capacity and seasonality","Indicative pricing, currency and preferred delivery terms","Target markets, lead time and storage conditions"],
      questions:[
        {title:"Can a small Canadian manufacturer contact Dookan?",text:"Yes. Share your production capacity and minimum order. A smaller supplier can start with an exploratory inquiry; order size and destination suitability will be assessed together."},
        {title:"Does Dookan guarantee an international buyer?",text:"No. We discuss commercial opportunities and potential connections. Orders and partnerships depend on buyer interest, due diligence, documentation and agreement on terms."},
      ],
      cta:"Send your Canadian product offer",
    },
    fr:{
      heading:"Exporter des produits canadiens vers les marchés internationaux",
      intro:"Dookan Inc est une entreprise canadienne d’import-export établie à Toronto. Nous invitons les producteurs, transformateurs, fabricants et grossistes alimentaires canadiens à explorer des débouchés auprès d’acheteurs étrangers et des solutions adaptées aux marchés internationaux.",
      sections:[
        {title:"À qui s’adressent nos services?",text:"Les producteurs agricoles, fabricants et fournisseurs canadiens disposant d’une offre commerciale stable peuvent nous présenter leurs produits. Précisez les marchandises offertes, les formats en vrac ou prêts pour la vente au détail et les marchés visés. Nous privilégions les aliments et produits de consommation connexes; les autres possibilités sont étudiées au cas par cas."},
        {title:"De l’offre de produits au projet d’exportation",text:"Une discussion commence par les fiches techniques, les volumes disponibles et une offre concurrentielle. Nous évaluons la compatibilité commerciale du produit avec la destination, puis discutons de l’approvisionnement, des contacts possibles avec des acheteurs et de la planification des expéditions. Toute vente dépend de la demande, des conditions convenues et des exigences applicables."},
        {title:"Établir une relation d’approvisionnement durable",text:"Les acheteurs internationaux recherchent des volumes fiables, une qualité constante, des documents précis et des délais réalistes. Un plan d’approvisionnement régulier est souvent plus utile qu’un prix ponctuel très bas. Identifiez votre capacité saisonnière, vos commandes minimales et les formats d’emballage réellement disponibles."},
      ],
      checklistTitle:"Renseignements à transmettre par les fournisseurs canadiens",
      checklist:["Nom de l’entreprise et lieu de production ou d’approvisionnement au Canada","Catalogue, fiches techniques, origine et certifications disponibles","Formats, commande minimale, capacité mensuelle et saisonnalité","Prix indicatifs, devise et conditions de livraison souhaitées","Marchés cibles, délais et conditions de conservation"],
      questions:[
        {title:"Un petit fabricant canadien peut-il communiquer avec Dookan?",text:"Oui. Indiquez votre capacité de production et votre commande minimale. Nous pouvons commencer par un échange exploratoire et examiner ensemble les volumes et les destinations."},
        {title:"Dookan garantit-elle de trouver un acheteur international?",text:"Non. Nous discutons des possibilités commerciales et des contacts éventuels. Les commandes et partenariats dépendent de l’intérêt des acheteurs, des vérifications, de la documentation et de l’accord sur les conditions."},
      ],
      cta:"Présentez votre offre de produits canadiens",
    },
  },
  exportToCanada: {
    en:{
      heading:"Export food products to Canada",
      intro:"Looking for a Canadian import and distribution partner? Dookan Inc welcomes international food suppliers interested in reaching grocery, restaurant and wholesale buyers in Canada. Start with a business inquiry before committing to production or shipment.",
      sections:[
        {title:"Explore the Canadian market with Dookan Inc",text:"Our Toronto-based business focuses on business-to-business food trade. Suppliers can present fresh fruits and vegetables, spices and pantry goods, non-alcoholic beverages and other relevant food categories. Tell us about your factory or farm, export history, available products and the buyers you hope to reach."},
        {title:"Present a complete supplier offer",text:"A catalogue alone is not enough to assess an international supply offer. We need product specifications, ingredients and allergens where applicable, packaging photos, shelf life, origin, carton and pallet details, capacity and price. For chilled or frozen products, include the required temperature and proposed transport conditions."},
        {title:"Confirm eligibility before shipping",text:"Import conditions vary by product and country of origin. Canadian requirements may include licensing, preventive controls, traceability and specific labels or certificates. Check the Canadian Food Inspection Agency’s product-specific guidance and AIRS before any shipment. We review commercial suitability alongside the necessary documentation; an inquiry does not establish approval or permission to import."},
      ],
      checklistTitle:"International supplier inquiry checklist",
      checklist:["Legal company name, country, website and business contact","Food product list, specifications, photos, ingredients and allergens","Country of origin, shelf life, batch identification and available documents","Minimum order, export price, currency, production capacity and lead time","Proposed freight method, delivery terms and temperature conditions"],
      questions:[
        {title:"Can Dookan review a supplier outside Canada?",text:"Yes. Suppliers worldwide can introduce their product offer. The ability to import and distribute specific goods will depend on Canadian requirements, origin, product characteristics and commercial agreement."},
        {title:"Should I send samples or a commercial shipment immediately?",text:"No. First confirm the applicable import conditions and discuss sample handling, costs and commercial interest. Do not ship until the responsible parties agree and all applicable requirements have been checked."},
      ],
      sources:[official.en.food,official.en.airs],
      cta:"Introduce your company and products to Canada",
    },
    fr:{
      heading:"Exporter des produits alimentaires vers le Canada",
      intro:"Vous recherchez un partenaire canadien pour l’importation et la distribution? Dookan Inc accueille les fournisseurs alimentaires internationaux qui souhaitent rejoindre les épiceries, les restaurants et les acheteurs en gros au Canada. Présentez d’abord votre projet avant d’engager la production ou l’expédition.",
      sections:[
        {title:"Explorer le marché canadien avec Dookan Inc",text:"Notre entreprise établie à Toronto se consacre au commerce alimentaire interentreprises. Les fournisseurs peuvent présenter des fruits et légumes frais, des épices, des produits d’épicerie, des boissons non alcoolisées et d’autres catégories pertinentes. Décrivez votre usine ou exploitation, votre expérience d’exportation, vos produits et les acheteurs visés."},
        {title:"Présenter une offre complète",text:"Un catalogue ne suffit pas à évaluer une offre internationale. Nous avons besoin de fiches techniques, des ingrédients et allergènes le cas échéant, de photos d’emballage, de la durée de conservation, de l’origine, du conditionnement, de la capacité et du prix. Pour les aliments réfrigérés ou surgelés, précisez la température requise et les conditions de transport proposées."},
        {title:"Vérifier l’admissibilité avant l’expédition",text:"Les conditions d’importation varient selon le produit et le pays d’origine. Les exigences canadiennes peuvent comprendre des licences, des contrôles préventifs, la traçabilité et des mentions d’étiquetage ou certificats particuliers. Consultez les ressources de l’Agence canadienne d’inspection des aliments et le SARI avant l’expédition. Nous examinons la faisabilité commerciale et les documents nécessaires; une demande ne constitue pas une autorisation d’importer."},
      ],
      checklistTitle:"Liste de vérification pour les fournisseurs internationaux",
      checklist:["Raison sociale, pays, site Web et coordonnées professionnelles","Liste des aliments, fiches techniques, photos, ingrédients et allergènes","Origine, durée de conservation, identification des lots et documents disponibles","Commande minimale, prix d’exportation, devise, capacité et délai","Mode de transport, conditions de livraison et température"],
      questions:[
        {title:"Dookan peut-elle étudier une offre provenant de l’étranger?",text:"Oui. Les fournisseurs du monde entier peuvent présenter leur offre. L’importation et la distribution dépendent des exigences canadiennes, de l’origine, des caractéristiques du produit et des conditions commerciales."},
        {title:"Dois-je expédier immédiatement des échantillons ou des marchandises?",text:"Non. Vérifiez d’abord les conditions applicables et discutez de la gestion des échantillons, des coûts et de l’intérêt commercial. N’expédiez rien avant l’accord des parties responsables et la vérification des exigences applicables."},
      ],
      sources:[official.fr.food,official.fr.airs],
      cta:"Présentez votre entreprise et vos produits au Canada",
    },
  },
  food: {
    en:{
      heading:"Food import and wholesale supply in Toronto, Canada",
      intro:"Dookan Inc connects food supply opportunities with the needs of Canadian grocery retailers, independent supermarkets, restaurants and distributors. Tell us what you need, your order sizes and where you receive goods.",
      sections:[
        {title:"Food categories for professional buyers",text:"Our trade focus includes fresh fruits and vegetables, spices, grains and pantry products, processed vegetables and non-alcoholic beverages. Inquiries about frozen seafood are also welcome for assessment. Product availability, origins, pack sizes and permitted import conditions must be confirmed before accepting an order."},
        {title:"Supply planning for retailers and restaurants",text:"For a useful quotation, specify the product, preferred quality or grade, case size, frequency, expected weekly volume and delivery destination. A grocery business may need retail-ready units; a restaurant may need bulk formats and dependable replenishment. We evaluate the appropriate sourcing and commercial options for each inquiry."},
        {title:"Toronto and Greater Toronto Area buyer inquiries",text:"Grocery stores, restaurant operators and food distributors in Toronto, Scarborough and the wider Greater Toronto Area can contact our team. Buyers elsewhere in Canada can also send requirements. Delivery feasibility, minimum order, pricing, lead time and special handling will be discussed for the particular request."},
      ],
      checklistTitle:"Request a wholesale food quotation",
      checklist:["Business name and delivery city","Required products, grade, pack sizes and estimated volume","One-time or recurring orders and preferred frequency","Required delivery window and ambient, chilled or frozen storage needs","Any origin, ingredient or documentation requirements"],
      questions:[
        {title:"Can I order directly from this page?",text:"This is a business inquiry page, not a live inventory or checkout. Contact us to confirm current availability, minimum quantities and pricing before placing an order."},
        {title:"Does Dookan supply restaurants and independent grocery stores?",text:"These are among the buyer types we focus on. Send your product and volume requirements so that our team can assess whether a suitable supply option is available."},
      ],
      cta:"Request a wholesale food quotation",
    },
    fr:{
      heading:"Importation et approvisionnement alimentaire en gros à Toronto, Canada",
      intro:"Dookan Inc relie les possibilités d’approvisionnement alimentaire aux besoins des épiceries, supermarchés indépendants, restaurants et distributeurs canadiens. Précisez les produits recherchés, les volumes et le lieu de réception.",
      sections:[
        {title:"Catégories alimentaires pour les acheteurs professionnels",text:"Nous privilégions les fruits et légumes frais, les épices, les céréales et produits d’épicerie, les légumes transformés et les boissons non alcoolisées. Les demandes concernant les produits de la mer surgelés peuvent également être étudiées. La disponibilité, l’origine, les formats et les conditions d’importation autorisées doivent être confirmés avant toute commande."},
        {title:"Planifier l’approvisionnement des commerces et restaurants",text:"Pour obtenir une soumission pertinente, indiquez le produit, la qualité ou catégorie souhaitée, le format des caisses, la fréquence, le volume hebdomadaire prévu et la destination. Une épicerie peut préférer des produits prêts pour la vente; un restaurant peut avoir besoin de formats en vrac et de réapprovisionnements réguliers. Nous évaluons les options adaptées à chaque demande."},
        {title:"Acheteurs de Toronto et du Grand Toronto",text:"Les épiceries, restaurateurs et distributeurs alimentaires de Toronto, Scarborough et du Grand Toronto peuvent communiquer avec notre équipe. Les acheteurs ailleurs au Canada peuvent également soumettre leurs besoins. La faisabilité de la livraison, les quantités minimales, les prix, les délais et la manutention particulière seront discutés pour chaque demande."},
      ],
      checklistTitle:"Demander une soumission alimentaire en gros",
      checklist:["Nom de l’entreprise et ville de livraison","Produits, catégorie, conditionnement et volume estimé","Commandes ponctuelles ou régulières et fréquence souhaitée","Délai de livraison et besoins de conservation ambiante, réfrigérée ou surgelée","Exigences relatives à l’origine, aux ingrédients ou aux documents"],
      questions:[
        {title:"Puis-je commander directement sur cette page?",text:"Cette page sert aux demandes professionnelles et ne présente ni inventaire en temps réel ni paiement en ligne. Communiquez avec nous pour confirmer la disponibilité, les quantités minimales et les prix."},
        {title:"Dookan approvisionne-t-elle les restaurants et épiceries indépendantes?",text:"Ces types d’acheteurs font partie de notre cible commerciale. Présentez vos besoins en produits et en volumes pour que notre équipe puisse évaluer les solutions disponibles."},
      ],
      cta:"Demander une soumission alimentaire en gros",
    },
  },
  exportGuide: {
    en:{
      heading:"How to export from Canada: a practical checklist",
      intro:"For Canadian producers and manufacturers considering their first international sale, a successful export plan begins before the first shipment. Use this guide to organize your supply offer and identify the decisions to discuss with a trade partner.",
      sections:[
        {title:"1. Evaluate your capacity and target market",text:"Select a specific product and destination instead of trying to serve every market. Identify your available monthly volume, ability to replenish, production costs, competing products, buyer types and likely route to market. Consider a pilot order only if it will not disrupt commitments to existing customers."},
        {title:"2. Prepare your export offer",text:"Create a concise specification sheet with origin, product dimensions or pack sizes, shelf life, quality criteria and supporting documents. Quote in a clearly stated currency with a defined minimum order. Specify whether freight and insurance are included and identify which responsibilities the parties expect to assume."},
        {title:"3. Check destination requirements",text:"Requirements vary across countries and goods. Confirm relevant restrictions, required certificates, product standards, labels, importer obligations and shipment documentation with qualified trade professionals and the destination authorities. Do not assume permission to sell in Canada automatically permits entry into another country."},
        {title:"4. Plan buyer verification and delivery",text:"Before accepting a purchase order, identify the buyer and confirm contact details, payment arrangements, specifications, quantities, delivery responsibilities and how claims or shortages will be handled. For perishable foods, include temperature, transit time and contingency planning. Keep a written record of the agreed terms."},
      ],
      checklistTitle:"Export readiness checklist",
      checklist:["Choose a product and a realistic destination market","Estimate available capacity, cost, price and lead time","Prepare current product specifications and certificates where relevant","Confirm destination import requirements and who handles them","Verify prospective buyers and agree payment and delivery arrangements"],
      questions:[
        {title:"How do I find international buyers for Canadian products?",text:"Start by defining the industry, country and type of buyer that needs your product. A trade partner can help explore opportunities; the Trade Commissioner Service also provides export planning resources. No introduction guarantees a purchase order."},
        {title:"Can I export without checking destination regulations?",text:"No. Before a commercial shipment, the responsible parties should confirm what applies to that particular product, origin and destination. A customs broker or qualified trade adviser can help with the appropriate process."},
      ],
      sources:[official.en.export],
      cta:"Discuss your Canadian export plan",
    },
    fr:{
      heading:"Comment exporter du Canada : liste de vérification pratique",
      intro:"Pour les producteurs et fabricants canadiens qui envisagent une première vente internationale, la préparation commence avant la première expédition. Ce guide aide à structurer l’offre et à cerner les décisions à prendre avec un partenaire commercial.",
      sections:[
        {title:"1. Évaluer la capacité et le marché cible",text:"Choisissez un produit et une destination précise plutôt que d’essayer de couvrir tous les marchés. Déterminez le volume mensuel disponible, la capacité de réapprovisionnement, les coûts de production, les produits concurrents, les acheteurs et les canaux de distribution. Une commande pilote ne devrait pas compromettre vos engagements envers les clients existants."},
        {title:"2. Préparer l’offre d’exportation",text:"Rédigez une fiche technique concise indiquant l’origine, les dimensions ou formats, la durée de conservation, les critères de qualité et les documents justificatifs. Indiquez la devise et la quantité minimale. Précisez si le transport et l’assurance sont inclus et répartissez les responsabilités envisagées entre les parties."},
        {title:"3. Vérifier les exigences de la destination",text:"Les exigences varient selon les pays et marchandises. Vérifiez les restrictions, certificats, normes, étiquettes, obligations de l’importateur et documents d’expédition applicables auprès de spécialistes et des autorités du pays de destination. Une autorisation de vente au Canada ne garantit pas l’admissibilité dans un autre pays."},
        {title:"4. Vérifier les acheteurs et planifier la livraison",text:"Avant d’accepter un bon de commande, identifiez l’acheteur et confirmez ses coordonnées, les modalités de paiement, les spécifications, les volumes, les responsabilités de livraison et le traitement des réclamations ou écarts. Pour les denrées périssables, prévoyez la température, le délai de transport et les imprévus. Conservez les conditions convenues par écrit."},
      ],
      checklistTitle:"Liste de vérification de la préparation à l’exportation",
      checklist:["Choisir un produit et un marché de destination réaliste","Estimer la capacité, le coût, le prix et le délai","Préparer des fiches techniques et certificats à jour, le cas échéant","Vérifier les exigences de destination et répartir les responsabilités","Vérifier les acheteurs potentiels et convenir des modalités de paiement et de livraison"],
      questions:[
        {title:"Comment trouver des acheteurs internationaux de produits canadiens?",text:"Définissez d’abord le secteur, le pays et le type d’acheteur qui a besoin de votre produit. Un partenaire commercial peut aider à explorer des possibilités; le Service des délégués commerciaux propose aussi des ressources de planification. Aucune mise en relation ne garantit une commande."},
        {title:"Puis-je exporter sans vérifier les règles du pays de destination?",text:"Non. Avant une expédition commerciale, les parties responsables doivent vérifier les exigences applicables au produit, à son origine et à la destination. Un courtier en douane ou un conseiller qualifié peut aider à déterminer la démarche appropriée."},
      ],
      sources:[official.fr.export],
      cta:"Discutez de votre projet d’exportation canadien",
    },
  },
  importGuide: {
    en:{
      heading:"How to export food to Canada: supplier and import checklist",
      intro:"International food suppliers can use this guide to prepare for a Canadian buyer or importer discussion. Canada’s requirements are product-specific and can change; this commercial checklist is a starting point, not a determination that a shipment is admissible.",
      sections:[
        {title:"1. Identify the food and its origin",text:"Document the exact product, ingredients, intended use, processing method, country of origin and storage requirements. A seemingly similar product can have different import conditions because of its ingredients, origin or intended use. Use the CFIA reference system to research the particular commodity."},
        {title:"2. Establish who is responsible for importing",text:"Determine the prospective Canadian importer and who will manage the import declarations, applicable licences and supporting documents. The Safe Food for Canadians Regulations set requirements including licensing, preventive controls and traceability for most food imports. The importer must check the rules that apply to the transaction before shipment."},
        {title:"3. Prepare product and packaging information",text:"Share specifications, ingredient and allergen details where applicable, package artwork, country of origin, codes for lot identification, net quantities, shelf life and storage instructions. Requirements for labels and other product-specific documentation should be reviewed against the Canadian rules for the exact product; do not print final packaging or dispatch goods based only on an initial offer."},
        {title:"4. Verify the shipment plan and commercial terms",text:"Provide the proposed carton and pallet quantities, freight method, estimated transit time, delivery terms, currency and pricing. Confirm responsibilities for customs, inspection arrangements, temperature control for perishables and unexpected delays. Commercial acceptance and regulatory eligibility are separate checks; do not proceed until both have been addressed."},
      ],
      checklistTitle:"Documents and details to gather before a Canadian buyer inquiry",
      checklist:["Product catalogue and technical specifications","Origin, ingredients and allergens, packaging artwork and shelf-life details","Lot identification and available supporting certificates","Proposed importer, quantities, delivery responsibilities and shipment conditions","Current commodity-specific requirements checked using CFIA guidance and AIRS"],
      questions:[
        {title:"Where do I check import conditions for a particular food?",text:"Use CFIA’s Automated Import Reference System (AIRS) to find commodity- and origin-specific information. It is updated frequently and is a reference; consult the applicable legislation and qualified professionals when determining what is required."},
        {title:"Does a supplier inquiry mean the product is approved in Canada?",text:"No. Product admissibility and all applicable commercial, safety, labelling and documentation requirements must be assessed separately for each shipment."},
      ],
      sources:[official.en.food,official.en.airs],
      cta:"Discuss your food supply offer for Canada",
    },
    fr:{
      heading:"Comment exporter des aliments vers le Canada : guide pour les fournisseurs",
      intro:"Ce guide aide les fournisseurs alimentaires internationaux à préparer un échange avec un acheteur ou importateur canadien. Les exigences changent selon les produits et peuvent évoluer; cette liste commerciale constitue un point de départ, non une décision d’admissibilité.",
      sections:[
        {title:"1. Identifier précisément l’aliment et son origine",text:"Documentez le produit, ses ingrédients, son utilisation prévue, sa méthode de transformation, son pays d’origine et ses conditions de conservation. Deux produits semblables peuvent être soumis à des exigences différentes selon leurs ingrédients, leur origine ou leur utilisation. Consultez l’outil de référence de l’ACIA pour la denrée concernée."},
        {title:"2. Déterminer les responsabilités d’importation",text:"Identifiez l’importateur canadien envisagé et les parties chargées des déclarations, des licences applicables et des documents justificatifs. Le Règlement sur la salubrité des aliments au Canada prévoit notamment des exigences de licence, de contrôles préventifs et de traçabilité pour la plupart des importations alimentaires. L’importateur doit vérifier les règles propres à la transaction avant l’expédition."},
        {title:"3. Préparer les fiches produits et l’emballage",text:"Transmettez les fiches techniques, les ingrédients et allergènes le cas échéant, les maquettes d’emballage, l’origine, les codes de lots, les quantités nettes, la durée de conservation et les conditions de stockage. Vérifiez les exigences canadiennes d’étiquetage et de documentation pour le produit précis; n’imprimez pas d’emballage définitif et n’expédiez pas de marchandises sur la seule base d’une offre initiale."},
        {title:"4. Vérifier le plan d’expédition et les conditions commerciales",text:"Indiquez le nombre de caisses et palettes, le mode de transport, le délai estimé, les conditions de livraison, la devise et les prix. Répartissez les responsabilités douanières et d’inspection, la maîtrise de la température des denrées périssables et la gestion des retards. L’acceptation commerciale et l’admissibilité réglementaire sont deux vérifications distinctes; elles doivent toutes les deux être traitées."},
      ],
      checklistTitle:"Documents et renseignements à rassembler avant une demande",
      checklist:["Catalogue et fiches techniques des produits","Origine, ingrédients et allergènes, maquettes d’emballage et durée de conservation","Identification des lots et certificats disponibles","Importateur envisagé, quantités, responsabilités de livraison et conditions de transport","Exigences propres aux denrées vérifiées auprès de l’ACIA et du SARI"],
      questions:[
        {title:"Où puis-je vérifier les conditions pour un aliment particulier?",text:"Consultez le Système automatisé de référence à l’importation (SARI) de l’ACIA pour les exigences selon la denrée et son origine. Cet outil de référence est mis à jour fréquemment; consultez aussi la législation applicable et des spécialistes qualifiés pour déterminer les obligations."},
        {title:"Une demande de fournisseur signifie-t-elle que le produit est autorisé au Canada?",text:"Non. L’admissibilité du produit et les exigences commerciales, sanitaires, d’étiquetage et de documentation applicables doivent être évaluées séparément pour chaque expédition."},
      ],
      sources:[official.fr.food,official.fr.airs],
      cta:"Discutez de votre offre alimentaire pour le Canada",
    },
  },
};
const relatedPages: Record<TradeKey, TradeKey[]> = {
  usa:["exporters", "exportToCanada", "produce"],
  bangladesh:["exporters", "exportToCanada", "pantry"],
  india:["exporters", "importGuide", "pantry"],
  philippines:["exporters", "exportToCanada", "beverages"],
  uk:["exporters", "exportToCanada", "pantry"],
  uae:["exporters", "importGuide", "beverages"],
  saudi:["exporters", "exportToCanada", "pantry"],
  eu:["exporters", "exportToCanada", "importGuide"],

  produce:["food","importGuide","exporters","pantry","beverages"],
  pantry:["food","importGuide","exporters","produce","beverages"],
  beverages:["food","importGuide","exporters","produce","pantry"],
  exporters:["exportGuide","exportToCanada","food","produce","pantry","beverages"],
  exportToCanada:["importGuide","food","exporters","produce","pantry","beverages"],
  food:["exportToCanada","importGuide","exporters","produce","pantry","beverages"],
  exportGuide:["exporters","exportToCanada","food"],
  importGuide:["exportToCanada","food","exporters"],
};
export default function TradeContent({page,locale}:{page:TradeKey;locale:Locale}) {
  const fr=locale==="fr", c=content[page][locale], url="https://dookan.ca"+routes[page][locale];
  const guide=page==="exportGuide"||page==="importGuide";
  const homeName=fr?"Accueil":"Home";
  const structured={
    "@context":"https://schema.org",
    "@graph":[
      {"@type":guide?"Article":"WebPage","@id":url+"#content",url, name:c.heading,
        ...(guide?{headline:c.heading,author:{"@type":"Organization",name:"DOOKAN INC",url:"https://dookan.ca/"},publisher:{"@type":"Organization",name:"DOOKAN INC",logo:{"@type":"ImageObject",url:"https://dookan.ca/logo.png"}}}:{}),
        description:c.intro,inLanguage:fr?"fr-CA":"en-CA",mainEntityOfPage:url},
      {"@type":"BreadcrumbList",itemListElement:[
        {"@type":"ListItem",position:1,name:homeName,item:"https://dookan.ca"+routes.home[locale]},
        {"@type":"ListItem",position:2,name:c.heading,item:url}
      ]}
    ]
  };
  return <TradePage locale={locale} page={page}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structured).replace(/</g,"\\u003c")}}/>
    <nav className={styles.breadcrumb} aria-label={fr?"Fil d’Ariane":"Breadcrumb"}><a href={routes.home[locale]}>{homeName}</a><span aria-hidden="true">/</span><span aria-current="page">{c.heading}</span></nav>
    <article className={styles.tradeArticle}>
      <div className={styles.tradeIntro}>
        <h1>{c.heading}</h1>
        <p>{c.intro}</p>
        <a className={styles.tradeAction} href={routes.home[locale]+"#contact"}>{c.cta}</a>
      </div>
      <div className={styles.tradeColumns}>
        <div className={styles.tradeBody}>
          {c.sections.map(block=><section key={block.title}><h2>{block.title}</h2><p>{block.text}</p></section>)}
          {c.sources&&<section className={styles.officialSources}><h2>{fr?"Ressources officielles":"Official resources"}</h2><ul>{c.sources.map(source=><li key={source.url}><a href={source.url}>{source.label}</a></li>)}</ul></section>}
        </div>
        <aside className={styles.tradeChecklist}><h2>{c.checklistTitle}</h2><ul>{c.checklist.map(item=><li key={item}>{item}</li>)}</ul></aside>
      </div>
      <section className={styles.tradeFaq}><h2>{fr?"Questions fréquentes":"Frequently asked questions"}</h2>
        {c.questions.map(q=><div key={q.title}><h3>{q.title}</h3><p>{q.text}</p></div>)}
      </section>
    </article>
    {(page==="exporters"||page==="exportToCanada"||marketLinks.some(m=>m.key===page))&&<section className={styles.related}><h2>{fr?"Explorer les marchés commerciaux":"Explore trade markets"}</h2><nav aria-label={fr?"Marchés commerciaux":"Trade markets"}>{marketLinks.filter(m=>m.key!==page).map(m=><a key={m.key} href={routes[m.key][locale]}>{m[locale]}<span aria-hidden="true">→</span></a>)}</nav></section>}
    <section className={styles.related}><h2>{fr?"Explorez nos services et guides":"Explore our services and guides"}</h2><nav aria-label={fr?"Pages connexes":"Related pages"}>{relatedPages[page].map(key=><a key={key} href={routes[key][locale]}>{content[key][locale].heading}<span aria-hidden="true">→</span></a>)}</nav></section>
  </TradePage>;
}
