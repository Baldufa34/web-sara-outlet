import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown, ChevronUp, Clock3, Facebook, Instagram, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import './LaSaraOutletWebBoutique.css';

type Lang = 'ca' | 'es' | 'en';
const instagram = 'https://www.instagram.com/lasaraoutletboutique/';
const facebook = 'https://www.facebook.com/profile.php?id=100063486783906';
const telephone = 'tel:+34930425785';
const email = 'mailto:lasaraoutlet@gmail.com';
const map = 'https://www.google.com/maps/search/?api=1&query=La+Sara+Outlet+Carrer+Nou+9+Sant+Pol+de+Mar&query_place_id=ChIJI1QnNQ45uxIRCCvH7t6IECM';
const logo = './assets/logo.jpg';
const pictures = { hero: './assets/facana-la-sara.webp', rack: './assets/editorial-rack.webp', craft: './assets/sara-artesania.webp' };
const copy = {
 ca: {
  title:"La Sara Outlet · Moda femenina i complements a Sant Pol de Mar",
  description:"Descobreix La Sara Outlet, boutique de moda femenina, primeres marques i complements artesanals al carrer Nou de Sant Pol de Mar.",
  nav:['La col·lecció','Marques','La boutique','Visita’ns'], contact:'Vine a veure’ns', menu:'Obrir el menú', close:'Tancar el menú', skip:'Salta al contingut',
  heroKicker:'Moda femenina · Sant Pol de Mar', heroFirst:'Estil propi.',heroSecond:'Preus outlet.',heroBody:'Primeres marques, peces especials i complements amb personalitat. Descobreix una manera de vestir que parla de tu, al cor de Sant Pol de Mar.',
  discover:'Descobreix la selecció', visit:'Visita la boutique', editorial:'Imatge editorial d’inspiració (IA)', heroPhoto:'Façana de La Sara Outlet al carrer Nou de Sant Pol de Mar', heroPhotoCaption:'La nostra boutique · fotografia retocada', heroLocation:'Carrer Nou, 9 · Sant Pol de Mar',
  promise:['Primeres marques','Moda i complements','Comerç de proximitat'],
  selectionKicker:'La nostra selecció',selectionTitle:'El gust de trobar',selectionItalic:'aquella peça.',selectionText:'De les peces de cada dia a les més especials, una selecció per vestir-te a la teva manera.',
  cats:[['Roba','Camises, jerseis, pantalons, faldilles, abrics i gavardines. Troba peces que puguis combinar i fer teves.'],['Complements','Bosses, moneders, joies, bijuteria, guants i mitjons per donar el teu toc personal.'],['Calçat','Sabates per completar el teu estil, des de les combinacions quotidianes fins a les ocasions especials.']],
  newItems:'Consulta les novetats a Instagram',stock:'La selecció varia; consulta la disponibilitat a la botiga.',
  brandsKicker:'L’outlet de Sant Pol',brandsTitle:'Marques amb caràcter.',brandsText:'Algunes de les marques que formen part de la nostra proposta de moda.',brandsNote:'Marques anunciades a la web de La Sara. La disponibilitat pot variar.',
  craftKicker:'Detalls amb ànima',craftTitle:'Més enllà de la moda.',craftBody:'També hi trobaràs productes de marca pròpia i complements fets a mà. Petits detalls per descobrir, regalar o fer teus.',craftCaption:'Banyador La Sara i moneder artesanal La Singer · Fotografia: Ajuntament de Sant Pol de Mar',craftLink:'Descobreix més a la botiga',
  aboutKicker:'La nostra boutique',aboutTitle:'La moda, de prop.',aboutBody:'Al carrer Nou de Sant Pol de Mar, La Sara és un espai per gaudir de la moda sense presses. Una boutique de primeres marques a preus outlet, amb una selecció de roba, complements i peces singulars.',aboutBody2:'Vine a descobrir què hi ha de nou, a emprovar-te peces i a trobar el teu propi estil.',
  socialTitle:'Segueix totes les novetats.',socialBody:'Troba inspiració i descobreix les peces que compartim a les nostres xarxes.',follow:'Segueix-nos a Instagram',
  visitKicker:'T’hi esperem',visitTitle:'Ens veiem a',visitItalic:'Sant Pol.',addressLabel:'Adreça',phoneLabel:'Telèfon',emailLabel:'Correu electrònic',hoursLabel:'Horari de la boutique',hoursRows:[['Dilluns i dimarts','Tancat'],['Dimecres i dijous','10:30–13:00 · 17:30–20:00'],['Divendres i dissabte','10:30–13:30 · 17:30–20:30'],['Diumenge','11:00–14:00']],hoursNote:'L’horari pot variar en festius. Truca’ns abans de venir si tens cap dubte.',directions:'Com arribar',call:'Truca’ns',mapTitle:'Mapa de La Sara Outlet a Sant Pol de Mar',footerTag:'Moda de primeres marques i complements.',footerContact:'Contacte',footerExplore:'Descobreix',footerSocial:'Segueix-nos',rights:'Tots els drets reservats.',toTop:'Torna a dalt',language:'Idioma'
 },
 es: {
  title:"La Sara Outlet · Moda femenina y complementos en Sant Pol de Mar",
  description:"Descubre La Sara Outlet, boutique de moda femenina, primeras marcas y complementos artesanales en Carrer Nou, Sant Pol de Mar.",
  nav:['La colección','Marcas','La boutique','Visítanos'],contact:'Ven a vernos',menu:'Abrir el menú',close:'Cerrar el menú',skip:'Saltar al contenido',
  heroKicker:'Moda femenina · Sant Pol de Mar',heroFirst:'Estilo propio.',heroSecond:'Precios outlet.',heroBody:'Primeras marcas, prendas especiales y complementos con personalidad. Descubre una manera de vestir que habla de ti, en el corazón de Sant Pol de Mar.',
  discover:'Descubre la selección',visit:'Visita la boutique',editorial:'Imagen editorial de inspiración (IA)', heroPhoto:'Fachada de La Sara Outlet en Carrer Nou, Sant Pol de Mar', heroPhotoCaption:'Nuestra boutique · fotografía retocada',heroLocation:'Carrer Nou, 9 · Sant Pol de Mar',
  promise:['Primeras marcas','Moda y complementos','Comercio de proximidad'],
  selectionKicker:'Nuestra selección',selectionTitle:'El placer de encontrar',selectionItalic:'esa prenda.',selectionText:'De las prendas de cada día a las más especiales, una selección para vestir a tu manera.',
  cats:[['Ropa','Camisas, jerséis, pantalones, faldas, abrigos y gabardinas. Encuentra prendas que puedas combinar y hacer tuyas.'],['Complementos','Bolsos, monederos, joyas, bisutería, guantes y calcetines para dar tu toque personal.'],['Calzado','Zapatos para completar tu estilo, desde las combinaciones cotidianas hasta ocasiones especiales.']],
  newItems:'Consulta las novedades en Instagram',stock:'La selección varía; consulta la disponibilidad en la tienda.',
  brandsKicker:'El outlet de Sant Pol',brandsTitle:'Marcas con carácter.',brandsText:'Algunas de las marcas que forman parte de nuestra propuesta de moda.',brandsNote:'Marcas anunciadas en la web de La Sara. La disponibilidad puede variar.',
  craftKicker:'Detalles con alma',craftTitle:'Más allá de la moda.',craftBody:'También encontrarás productos de marca propia y complementos hechos a mano. Pequeños detalles para descubrir, regalar o hacer tuyos.',craftCaption:'Bañador La Sara y monedero artesanal La Singer · Fotografía: Ayuntamiento de Sant Pol de Mar',craftLink:'Descubre más en la tienda',
  aboutKicker:'Nuestra boutique',aboutTitle:'La moda, de cerca.',aboutBody:'En el Carrer Nou de Sant Pol de Mar, La Sara es un espacio para disfrutar de la moda sin prisas. Una boutique de primeras marcas a precios outlet, con una selección de ropa, complementos y prendas singulares.',aboutBody2:'Ven a descubrir las novedades, probarte prendas y encontrar tu propio estilo.',
  socialTitle:'Sigue todas las novedades.',socialBody:'Encuentra inspiración y descubre las prendas que compartimos en nuestras redes.',follow:'Síguenos en Instagram',
  visitKicker:'Te esperamos',visitTitle:'Nos vemos en',visitItalic:'Sant Pol.',addressLabel:'Dirección',phoneLabel:'Teléfono',emailLabel:'Correo electrónico',hoursLabel:'Horario de la boutique',hoursRows:[['Lunes y martes','Cerrado'],['Miércoles y jueves','10:30–13:00 · 17:30–20:00'],['Viernes y sábado','10:30–13:30 · 17:30–20:30'],['Domingo','11:00–14:00']],hoursNote:'El horario puede variar en festivos. Llámanos antes de venir si tienes alguna duda.',directions:'Cómo llegar',call:'Llámanos',mapTitle:'Mapa de La Sara Outlet en Sant Pol de Mar',footerTag:'Moda de primeras marcas y complementos.',footerContact:'Contacto',footerExplore:'Descubre',footerSocial:'Síguenos',rights:'Todos los derechos reservados.',toTop:'Volver arriba',language:'Idioma'
 },
 en: {
  title:"La Sara Outlet · Women's fashion and accessories in Sant Pol de Mar",
  description:"Discover La Sara Outlet, a women's fashion boutique with leading brands and artisan accessories on Carrer Nou in Sant Pol de Mar.",
  nav:['The collection','Brands','The boutique','Visit us'],contact:'Come visit us',menu:'Open menu',close:'Close menu',skip:'Skip to content',
  heroKicker:'Women’s fashion · Sant Pol de Mar',heroFirst:'Your own style.',heroSecond:'Outlet prices.',heroBody:'Leading brands, special pieces and accessories with personality. Find a way to dress that feels like you, in the heart of Sant Pol de Mar.',
  discover:'Explore the selection',visit:'Visit the boutique',editorial:'AI-generated editorial inspiration', heroPhoto:'La Sara Outlet storefront on Carrer Nou in Sant Pol de Mar', heroPhotoCaption:'Our boutique · retouched photograph',heroLocation:'Carrer Nou, 9 · Sant Pol de Mar',
  promise:['Leading brands','Fashion and accessories','Local independent shop'],
  selectionKicker:'Our selection',selectionTitle:'The joy of finding',selectionItalic:'that perfect piece.',selectionText:'From everyday essentials to special pieces, a selection to make your own.',
  cats:[['Clothing','Shirts, knitwear, trousers, skirts, coats and trench coats. Find pieces to mix, match and make your own.'],['Accessories','Bags, purses, jewellery, fashion jewellery, gloves and socks to add your personal touch.'],['Footwear','Shoes to complete your style, from everyday outfits to special occasions.']],
  newItems:'Explore what’s new on Instagram',stock:'Our selection changes; ask in the boutique about availability.',
  brandsKicker:'Sant Pol’s outlet',brandsTitle:'Brands with character.',brandsText:'A selection of the brands featured in our fashion offering.',brandsNote:'Brands listed on La Sara’s website. Availability may vary.',
  craftKicker:'Details with soul',craftTitle:'Beyond fashion.',craftBody:'Discover own-brand products and handmade accessories, too. Little details to discover, give as gifts or make your own.',craftCaption:'La Sara swimsuit and La Singer handmade purse · Photo: Sant Pol de Mar Town Council',craftLink:'Discover more in store',
  aboutKicker:'Our boutique',aboutTitle:'Fashion, up close.',aboutBody:'On Carrer Nou in Sant Pol de Mar, La Sara is a place to enjoy fashion at your own pace. A boutique of leading brands at outlet prices, with a selection of clothing, accessories and individual pieces.',aboutBody2:'Come and see what’s new, try on pieces and find your own style.',
  socialTitle:'Keep up with what’s new.',socialBody:'Find inspiration and discover the pieces we share on our social channels.',follow:'Follow us on Instagram',
  visitKicker:'See you soon',visitTitle:'See you in',visitItalic:'Sant Pol.',addressLabel:'Address',phoneLabel:'Telephone',emailLabel:'Email',hoursLabel:'Boutique opening hours',hoursRows:[['Monday & Tuesday','Closed'],['Wednesday & Thursday','10:30–13:00 · 17:30–20:00'],['Friday & Saturday','10:30–13:30 · 17:30–20:30'],['Sunday','11:00–14:00']],hoursNote:'Opening hours may vary on public holidays. Call us before visiting if you have any questions.',directions:'Get directions',call:'Call us',mapTitle:'Map of La Sara Outlet in Sant Pol de Mar',footerTag:'Leading fashion brands and accessories.',footerContact:'Contact',footerExplore:'Explore',footerSocial:'Follow us',rights:'All rights reserved.',toTop:'Back to top',language:'Language'
 }
};
const anchors = ['#seleccio', '#marques', '#boutique', '#visita'];
const brands = ['Soya Concept','The Boho Mind','MdM','LTB','Just White','Pànchic','Positano','Cossas Cossas'];
const brandClasses = ['soya','boho','mdm','ltb','white','panchic','positano','cossas'];

export const LaSaraOutletWebBoutique = () => {
 const [lang,setLang] = useState<Lang>('ca');
 useEffect(()=>{
  try {const saved=localStorage.getItem('lasara-lang');if(saved==='es'||saved==='en')setLang(saved);}catch{}
 },[]);
 const [menuOpen,setMenuOpen] = useState(false);
 const [activeCat,setActiveCat] = useState<number|null>(0);
 const t=copy[lang];
 useEffect(()=>{
  document.documentElement.lang=lang;
  document.title=t.title;
  let meta=document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if(!meta){meta=document.createElement('meta');meta.name='description';document.head.appendChild(meta);}
  meta.content=t.description;
 },[lang,t.title,t.description]);
 useEffect(()=>{
  const onKey=(e:KeyboardEvent)=>{if(e.key==='Escape')setMenuOpen(false)};
  window.addEventListener('keydown',onKey);
  return ()=>window.removeEventListener('keydown',onKey);
 },[]);
 const changeLanguage=(next:Lang)=>{setLang(next);setMenuOpen(false);try{localStorage.setItem('lasara-lang',next)}catch{}};
 const LanguageButtons=()=> <div className="ls-language" aria-label={t.language}>{(['ca','es','en'] as Lang[]).map(l=><button type="button" key={l} className={lang===l?'is-current':''} aria-pressed={lang===l} aria-label={{ca:'Català',es:'Español',en:'English'}[l]} onClick={()=>changeLanguage(l)}>{l.toUpperCase()}</button>)}</div>;
 const External=({href,children,className=''}:{href:string,children:React.ReactNode,className?:string})=><a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
 return <div className="la-sara" id="inici">
  <a className="ls-skip" href="#contingut">{t.skip}</a>
  <div className="ls-topline"><span>LA SARA OUTLET BOUTIQUE</span><span className="ls-topline-right">Carrer Nou, 9 · Sant Pol de Mar <a href={telephone}>93 042 57 85</a></span></div>
  <header className="ls-header">
   <nav className="ls-nav" aria-label={lang==="ca"?"Navegació principal":lang==="es"?"Navegación principal":"Main navigation"}>
    <a className="ls-brand" href="#inici" aria-label="La Sara Outlet">
     <img src={logo} alt="Logotip original La Sara" width="48" height="48"/>
     <span className="ls-brand-text"><strong>la sara<span>.</span></strong><small>OUTLET BOUTIQUE</small></span>
    </a>
    <div className="ls-nav-links">{t.nav.map((label,i)=><a key={anchors[i]} href={anchors[i]}>{label}</a>)}</div>
    <div className="ls-nav-actions"><LanguageButtons/><a className="ls-nav-cta" href="#visita">{t.contact}<ArrowUpRight size={14}/></a><button type="button" className="ls-menu-btn" aria-label={menuOpen?t.close:t.menu} aria-expanded={menuOpen} aria-controls="ls-mobile-nav" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X size={25}/>:<Menu size={25}/>}</button></div>
   </nav>
   {menuOpen&&<div className="ls-mobile-nav" id="ls-mobile-nav">{t.nav.map((label,i)=><a key={anchors[i]} href={anchors[i]} onClick={()=>setMenuOpen(false)}>{label}<ArrowUpRight size={18}/></a>)}<LanguageButtons/><a href={telephone} className="ls-button ls-button-dark"><Phone size={15}/>{t.call}</a></div>}
  </header>
  <main id="contingut">
   <section className="ls-hero" aria-labelledby="ls-hero-title">
    <div className="ls-hero-copy">
     <p className="ls-kicker"><span className="ls-kicker-dot"/>{t.heroKicker}</p>
     <h1 id="ls-hero-title">{t.heroFirst}<br/><em>{t.heroSecond}</em></h1>
     <p className="ls-hero-text">{t.heroBody}</p>
     <div className="ls-buttons"><a className="ls-button ls-button-dark" href="#seleccio">{t.discover}<ArrowDown size={16}/></a><a className="ls-text-link" href="#visita">{t.visit}<ArrowUpRight size={17}/></a></div>
     <a className="ls-hero-location" href="#visita"><MapPin size={17}/>{t.heroLocation}</a>
    </div>
    <figure className="ls-hero-visual">
     <img className="ls-hero-image" src={pictures.hero} alt={t.heroPhoto} width={1536} height={1024} fetchPriority="high"/>
     <figcaption>{t.heroPhotoCaption}</figcaption>
    </figure>
   </section>
   <div className="ls-promise" aria-label={t.selectionKicker}>{t.promise.map(p=><div key={p}><span className="ls-star" aria-hidden="true">✦</span>{p}</div>)}</div>
   <section className="ls-selection ls-section" id="seleccio">
    <div className="ls-selection-head"><div><p className="ls-kicker">{t.selectionKicker}</p><h2>{t.selectionTitle}<br/><em>{t.selectionItalic}</em></h2></div><p>{t.selectionText}</p></div>
    <div className="ls-selection-grid">
     <figure className="ls-rack-image"><img src={pictures.rack} alt={t.editorial} loading="lazy"/><figcaption>{t.editorial}</figcaption></figure>
     <div className="ls-category-list">
      {t.cats.map(([title,desc],i)=><div className={'ls-category '+(activeCat===i?'is-open':'')} key={i}>
       <button className="ls-category-button" type="button" aria-expanded={activeCat===i} aria-controls={'ls-category-'+i} onClick={()=>setActiveCat(activeCat===i?null:i)}><span>{title}</span>{activeCat===i?<ChevronUp size={21}/>:<ChevronDown size={21}/>}</button>
       {activeCat===i&&<div className="ls-category-content" id={'ls-category-'+i}><p>{desc}</p><External href={instagram} className="ls-text-link">{t.newItems}<ArrowUpRight size={16}/></External></div>}
      </div>)}
      <p className="ls-stock">{t.stock}</p>
     </div>
    </div>
   </section>
   <section className="ls-brands" id="marques">
    <div className="ls-brands-inner"><p className="ls-kicker">{t.brandsKicker}</p><h2>{t.brandsTitle}</h2><p>{t.brandsText}</p><div className="ls-brand-list">{brands.map((name,i)=><span className={'ls-brand-word '+brandClasses[i]} key={name}>{name}</span>)}</div><p className="ls-brands-note">{t.brandsNote}</p></div>
   </section>
   <section className="ls-crafted ls-section">
    <div className="ls-crafted-copy"><p className="ls-kicker">{t.craftKicker}</p><h2>{t.craftTitle}</h2><p>{t.craftBody}</p><a className="ls-text-link" href="#visita">{t.craftLink}<ArrowUpRight size={18}/></a></div>
    <figure className="ls-craft-image"><img src={pictures.craft} alt={lang==='ca'?'Banyador turquesa de La Sara i moneder artesanal de colors':lang==='es'?'Bañador turquesa de La Sara y monedero artesanal de colores':'Turquoise La Sara swimsuit and colourful handmade purse'} loading="lazy"/><figcaption>{t.craftCaption}</figcaption></figure>
   </section>
   <section className="ls-about" id="boutique">
    <div className="ls-about-inner"><div className="ls-about-emblem"><img src={logo} alt="" loading="lazy" width="164" height="169"/><span>la sara.</span><small>SANT POL DE MAR</small></div><div className="ls-about-text"><p className="ls-kicker">{t.aboutKicker}</p><h2>{t.aboutTitle}</h2><p>{t.aboutBody}</p><p>{t.aboutBody2}</p><a href="#visita" className="ls-button ls-button-light">{t.visit}<ArrowRight size={17}/></a></div></div>
   </section>
   <section className="ls-social ls-section"><div><p className="ls-kicker"><Instagram size={15}/> @lasaraoutletboutique</p><h2>{t.socialTitle}</h2><p>{t.socialBody}</p></div><External href={instagram} className="ls-button ls-button-dark"><Instagram size={18}/>{t.follow}<ArrowUpRight size={16}/></External></section>
   <section className="ls-visit" id="visita">
    <div className="ls-visit-inner">
     <div className="ls-visit-heading"><p className="ls-kicker">{t.visitKicker}</p><h2>{t.visitTitle}<br/><em>{t.visitItalic}</em></h2></div>
     <div className="ls-visit-grid">
      <div className="ls-visit-info">
       <div className="ls-contact-row"><MapPin size={19}/><div><h3>{t.addressLabel}</h3><address>Carrer Nou, 9, local<br/>08395 Sant Pol de Mar, Barcelona</address></div></div>
       <div className="ls-contact-row"><Phone size={18}/><div><h3>{t.phoneLabel}</h3><a href={telephone}>93 042 57 85</a></div></div>
       <div className="ls-contact-row"><Mail size={18}/><div><h3>{t.emailLabel}</h3><a href={email}>lasaraoutlet@gmail.com</a></div></div>
       <div className="ls-hours"><h3><Clock3 size={18}/>{t.hoursLabel}</h3><dl>{t.hoursRows.map(([name,time])=><div key={name}><dt>{name}</dt><dd>{time}</dd></div>)}</dl><p>{t.hoursNote}</p></div>
       <div className="ls-buttons"><External href={map} className="ls-button ls-button-dark">{t.directions}<ArrowUpRight size={17}/></External><a className="ls-text-link" href={telephone}><Phone size={16}/>{t.call}</a></div>
      </div>
      <div className="ls-map">
       <iframe title={t.mapTitle} loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=La%20Sara%20Outlet%20Carrer%20Nou%209%20Sant%20Pol%20de%20Mar&t=&z=17&ie=UTF8&iwloc=&output=embed"></iframe>
       <External href={map} className="ls-map-link"><span><MapPin size={17}/> Carrer Nou, 9 · Sant Pol de Mar</span><ArrowUpRight size={20}/></External>
      </div>
     </div>
    </div>
   </section>
  </main>
  <footer className="ls-footer"><div className="ls-footer-inner">
   <div className="ls-footer-main"><a className="ls-brand" href="#inici"><img src={logo} alt="La Sara Outlet" height="48" width="48" loading="lazy"/><span className="ls-brand-text"><strong>la sara<span>.</span></strong><small>OUTLET BOUTIQUE</small></span></a><p>{t.footerTag}</p></div>
   <div><h3>{t.footerExplore}</h3>{t.nav.map((label,i)=><a key={i} href={anchors[i]}>{label}</a>)}</div>
   <div><h3>{t.footerContact}</h3><a href={telephone}>93 042 57 85</a><a href={email}>lasaraoutlet@gmail.com</a><External href={map}>Carrer Nou, 9</External></div>
   <div><h3>{t.footerSocial}</h3><External href={instagram}><Instagram size={17}/> Instagram</External><External href={facebook}><Facebook size={17}/> Facebook</External></div>
  </div><div className="ls-footer-bottom"><span>© {new Date().getFullYear()} La Sara Outlet · {t.rights}</span><a href="#inici">{t.toTop} <ArrowUpRight size={14}/></a></div></footer>
  <a href={telephone} className="ls-floating-call" aria-label={t.call}><Phone size={19}/><span>{t.call}</span></a>
 </div>;
};

