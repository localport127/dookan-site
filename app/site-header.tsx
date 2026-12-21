"use client";

import { useEffect, useRef, useState } from "react";
import { routes, marketLinks, type Locale, type PageKey } from "./locale";

type Item = { label: string; href: string; keywords?: string };
type Menu = { label: string; items: Item[] };
const normalize = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

function Icon({name}: {name: "search" | "menu" | "close" | "chevron"}) {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {name==="search" ? <><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.3 4.3"/></> :
      name==="menu" ? <><path d="M3 6h18M3 12h18M3 18h18"/></> :
      name==="close" ? <path d="m6 6 12 12M18 6 6 18"/> : <path d="m7 10 5 5 5-5"/>}
  </svg>;
}

export default function SiteHeader({locale, page}: {locale: Locale; page: PageKey}) {
  const fr = locale === "fr";
  const home = routes.home[locale];
  const label = (en: string, french: string) => fr ? french : en;
  const menus: Menu[] = [
    {label: label("Services","Services"), items: [
      {label:label("Import to Canada","Importer au Canada"), href:routes.exportToCanada[locale], keywords:"export international supplier canada import export fournisseur"},
      {label:label("Export from Canada","Exporter du Canada"), href:routes.exporters[locale], keywords:"canadian exporters producers export canada fabricants producteurs"},
      {label:label("Food import & wholesale","Importation et vente en gros"),href:routes.food[locale],keywords:"food import grocery restaurant distribution aliments épicerie grossiste"},
      {label:label("International trade markets","Marchés commerciaux internationaux"),href:home+"#markets",keywords:"country market export import pays marché commerce"},
      {label:label("Business enquiry","Demande commerciale"),href:routes.enquiry[locale],keywords:"verified enquiry quotation demande commerciale soumission"},
      {label:label("All services","Tous les services"),href:home+"#services"},
    ]},
    {label:label("Products","Produits"), items: [
      {label:label("Fresh fruits & vegetables","Fruits et légumes frais"),href:routes.produce[locale],keywords:"fresh produce fruit légumes leafy greens"},
      {label:label("Spices, grains & pantry","Épices, céréales et épicerie"),href:routes.pantry[locale],keywords:"rice spices condiments dry goods grains riz céréales"},
      {label:label("Frozen fish & seafood","Poissons et fruits de mer"),href:home+"#seafood",keywords:"fish shrimp hilsa seafood poisson crevettes"},
      {label:label("Non-alcoholic beverages","Boissons non alcoolisées"),href:routes.beverages[locale],keywords:"juice drinks beverages boissons jus"},
      {label:label("Processed vegetables","Légumes transformés"),href:home+"#processed-vegetables"},
      {label:label("All products","Tous les produits"),href:home+"#products"},
    ]},
    {label:label("News & resources","Actualités et ressources"), items: [
      {label:label("Canadian export opportunities","Occasions d’exportation canadiennes"),href:routes.exporters[locale]},
      {label:label("Canadian market entry","Accès au marché canadien"),href:routes.exportToCanada[locale]},
      {label:label("How to export from Canada","Comment exporter du Canada"),href:routes.exportGuide[locale],keywords:"guide export readiness checklist préparation exportation"},
      {label:label("Food import requirements","Exigences d’importation alimentaire"),href:routes.importGuide[locale],keywords:"CFIA AIRS ACIA SARI food import rules documentation"} ,
      {label:label("Compliance","Conformité"),href:home+"#compliance",keywords:"CFIA SFCR regulatory ACIA RSAC"},
      {label:label("Company updates (Facebook)","Actualités de Dookan (Facebook)"),href:"https://www.facebook.com/dookaninc",keywords:"news updates actualités nouvelles Facebook"},
    ]},
  ];
  const about: Item = {label:label("About us","À propos"), href:routes.about[locale]};
  const contact: Item = {label:label("Contact","Nous joindre"),href:home+"#contact",keywords:"email téléphone phone whatsapp quote soumission"};
  const searchItems: Item[] = [
    {label:label("Home","Accueil"),href:home},about,...menus.flatMap(menu=>menu.items),...marketLinks.map(m=>({label:label("Canada – "+m.en,"Canada – "+m.fr),href:routes[m.key][locale],keywords:"trade export import market commerce exportation importation"})),contact,
  ].filter((item,idx,all)=>all.findIndex(x=>x.href===item.href)===idx);
  const [scrolled,setScrolled] = useState(false);
  const [mobile,setMobile] = useState(false);
  const [openMenu,setOpenMenu] = useState<number|null>(null);
  const [searchOpen,setSearchOpen] = useState(false);
  const [query,setQuery] = useState("");
  const root = useRef<HTMLElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const searchButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const close = () => {setOpenMenu(null);setMobile(false);setSearchOpen(false);};
  useEffect(()=>{
    const onScroll=()=>setScrolled(window.scrollY>24);
    const onPointer=(event:PointerEvent)=>{if(!root.current?.contains(event.target as Node)){setOpenMenu(null);setSearchOpen(false);setMobile(false);}};
    onScroll();
    window.addEventListener("scroll",onScroll,{passive:true});
    document.addEventListener("pointerdown",onPointer);
    return()=>{window.removeEventListener("scroll",onScroll);document.removeEventListener("pointerdown",onPointer);};
  },[]);
  useEffect(()=>{if(searchOpen)input.current?.focus();},[searchOpen]);
  const terms = normalize(query.trim()).split(/\s+/).filter(Boolean);
  const results = searchItems.filter(item=>terms.every(term=>normalize(item.label+" "+(item.keywords??"")).includes(term)));
  const solid = page!=="home" || scrolled || mobile || searchOpen || openMenu!==null;
  return <header role="banner" ref={root} className={`site-header ${page==="home"?"site-header-home":""} ${solid?"site-header-solid":""}`} onKeyDown={event=>{
    if(event.key==="Escape"){event.preventDefault();if(searchOpen)searchButton.current?.focus();else if(mobile)menuButton.current?.focus();else if(openMenu!==null)root.current?.querySelector<HTMLButtonElement>(`#site-menu-trigger-${openMenu}`)?.focus();close();}
  }}>
    <div className="site-header-inner">
      <div className="site-utility">
        <div className="site-language" role="group" aria-label={label("Choose language","Choisir la langue")}>
          <a href={routes[page].en} lang="en" hrefLang="en-CA" aria-current={!fr?"page":undefined}>English</a>
          <span aria-hidden="true">/</span>
          <a href={routes[page].fr} lang="fr" hrefLang="fr-CA" aria-current={fr?"page":undefined}>Français</a>
        </div>
      </div>
      <div className="site-nav-row">
        <a className="site-brand" href={home} aria-label="Dookan Inc">
          <img src="/logo.png" width="48" height="48" alt="" />
          <span><strong>DOOKAN INC</strong><small>{label("From source to global markets","De la source aux marchés mondiaux")}</small></span>
        </a>
        <nav id="site-primary-nav" className={`site-primary-nav ${mobile?"is-open":""}`} aria-label={label("Main navigation","Navigation principale")}>
          <a className="site-nav-link" href={home} aria-current={page==="home"?"page":undefined} onClick={close}>{label("Home","Accueil")}</a>
          <a className="site-nav-link" href={about.href} aria-current={page==="about"?"page":undefined} onClick={close}>{about.label}</a>
          {menus.map((menu,index)=><div className="site-menu" key={menu.label}>
            <button id={`site-menu-trigger-${index}`} type="button" className="site-nav-link site-menu-trigger" aria-expanded={openMenu===index} aria-controls={`site-dropdown-${index}`} onClick={()=>{setSearchOpen(false);setOpenMenu(openMenu===index?null:index);}}>
              {menu.label}<Icon name="chevron"/>
            </button>
            <div id={`site-dropdown-${index}`} className={`site-dropdown ${openMenu===index?"is-open":""}`}>
              {menu.items.map(item=><a key={item.href} href={item.href} onClick={close} aria-current={Object.values(routes).find(r=>r[locale]===item.href)===routes[page]?"page":undefined}>{item.label}</a>)}
            </div>
          </div>)}
          <a className="site-nav-link site-contact" href={contact.href} onClick={close}>{contact.label}</a>
        </nav>
        <div className="site-header-actions">
          <button ref={searchButton} type="button" className="site-icon-button" aria-label={label("Search website","Rechercher sur le site")} aria-expanded={searchOpen} aria-controls="site-search" onClick={()=>{setOpenMenu(null);setMobile(false);setSearchOpen(!searchOpen);}}><Icon name={searchOpen?"close":"search"}/></button>
          <button ref={menuButton} type="button" className="site-icon-button site-mobile-toggle" aria-label={mobile?label("Close menu","Fermer le menu"):label("Open menu","Ouvrir le menu")} aria-expanded={mobile} aria-controls="site-primary-nav" onClick={()=>{setOpenMenu(null);setSearchOpen(false);setMobile(!mobile);}}><Icon name={mobile?"close":"menu"}/></button>
        </div>
      </div>
      {searchOpen && <section className="site-search-panel" id="site-search" aria-label={label("Website search","Recherche sur le site")}>
        <label htmlFor="site-search-input">{label("What are you looking for?","Que recherchez-vous ?")}</label>
        <div className="site-search-input"><Icon name="search"/><input ref={input} id="site-search-input" type="search" value={query} onChange={event=>setQuery(event.target.value)} placeholder={label("Products, services, export…","Produits, services, exportation…")}/></div>
        <p className="site-search-count" role="status">{terms.length?label(`${results.length} matching results`,`${results.length} résultats`):label("Explore our website","Explorer notre site")}</p>
        <ul>{results.map(item=><li key={item.href}><a href={item.href} onClick={close}>{item.label}<span aria-hidden="true">↗</span></a></li>)}</ul>
        {results.length===0&&<p>{label("Try another search or contact us.","Essayez une autre recherche ou communiquez avec nous.")} <a href={contact.href} onClick={close}>{contact.label}</a></p>}
      </section>}
    </div>
  </header>;
}
