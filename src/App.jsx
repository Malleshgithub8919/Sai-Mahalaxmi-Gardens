import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Menu, X, Leaf, Sprout, Flower2, Trees, MapPin, Mail, PhoneCall, ChevronRight, Sun, Droplets, Shovel, BookOpen, House, Images, Info } from 'lucide-react';
import HomeBanner from './HomeBanner.jsx';
import nursery1 from './assets/nursery-01.webp';
import nursery2 from './assets/nursery-02.webp';
import nursery3 from './assets/nursery-03.webp';
import nursery4 from './assets/nursery-04.webp';
import nursery5 from './assets/nursery-05.webp';
import nursery6 from './assets/nursery-06.webp';
import nursery7 from './assets/nursery-07.webp';
import nursery8 from './assets/nursery-08.webp';
import nursery9 from './assets/nursery-09.webp';
import nursery10 from './assets/nursery-10.webp';
import nursery11 from './assets/nursery-11.webp';
import aboutGarden from './assets/about-garden.png';
import homeBannerPromo from './assets/home-banner-promo.png';
import gallery12 from './assets/gallery-12.webp';
import gallery13 from './assets/gallery-13.webp';
import gallery14 from './assets/gallery-14.webp';
import gallery15 from './assets/gallery-15.webp';
import gallery16 from './assets/gallery-16.webp';
import gallery17 from './assets/gallery-17.webp';
import gallery18 from './assets/gallery-18.webp';
import gallery19 from './assets/gallery-19.webp';
import gallery20 from './assets/gallery-20.webp';
import brandLogo from './assets/sai-mahalakshmi-gardens-logo.webp';

const photos = [nursery1,nursery2,nursery3,nursery4,nursery5,nursery6,nursery7,nursery8,nursery9,nursery10,nursery11];
const homeBannerSlides = [
 {src:homeBannerPromo,alt:'Sai Mahalakshmi Gardens Telugu promotional banner with nursery and plant categories',fit:'contain'},
 {src:nursery5,alt:'Rows of green nursery plants',fit:'cover'},
 {src:nursery9,alt:'A garden path surrounded by tropical plants',fit:'cover'},
 {src:nursery6,alt:'A garden view from Sai Mahalakshmi Gardens',fit:'cover'},
];
const plantsBannerSlides = [aboutGarden,nursery7,nursery5];
const galleryPhotos = [
 ...photos.filter(src=>src!==nursery11).map((src,index)=>({src,alt:`Sai Mahalakshmi Gardens view ${index+1}`})),
 {src:gallery12,alt:'Rows of trimmed shrubs growing at the nursery'},
 {src:gallery13,alt:'Potted plants beneath the nursery shade canopy'},
 {src:gallery14,alt:'Close view of variegated green foliage'},
 {src:gallery15,alt:'Potted snake plants grouped together'},
 {src:gallery16,alt:'A green lawn bordered by rows of plants'},
 {src:gallery17,alt:'Young plants growing in rows at the nursery'},
 {src:gallery18,alt:'A decorative stone garden path with plants'},
 {src:gallery19,alt:'A landscaped lawn with a decorative fountain'},
 {src:gallery20,alt:'Sai Mahalakshmi Gardens roadside signboard'},
];
const phone1='9440969998', phone2='9052994559';
const ownerName='P. Appanna (Paidi Appanna)';
const email='appanna.paidi@gmail.com';
const website='www.SaiMahalakshmiGardens.com';
const address='Near Bharath Petrol Bunk, Veeravaram Road, Kadiyam - 533126, Andhra Pradesh';
const mapUrl='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(address);
const waUrl='https://wa.me/919440969998?text='+encodeURIComponent('Hello Sai Mahalakshmi Gardens, I would like to know more about your plants.');
const WhatsAppIcon=({size=20})=><svg className="whatsapp-icon" width={size} height={size} viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16.04 3.2A12.72 12.72 0 0 0 5.07 22.5L3.2 28.8l6.47-1.7A12.73 12.73 0 1 0 16.04 3.2Zm0 23.3a10.58 10.58 0 0 1-5.39-1.48l-.39-.23-3.84 1.01 1.02-3.74-.25-.38A10.58 10.58 0 1 1 26.62 16.5 10.59 10.59 0 0 1 16.04 26.5Zm5.8-7.92c-.32-.16-1.88-.93-2.17-1.04-.29-.11-.5-.16-.71.16-.21.32-.82 1.04-1 1.25-.18.21-.37.24-.69.08-.32-.16-1.34-.49-2.55-1.57-.94-.84-1.58-1.88-1.76-2.2-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.55-.08-.16-.71-1.71-.98-2.34-.26-.61-.52-.53-.71-.54h-.61c-.21 0-.55.08-.84.4-.29.32-1.11 1.08-1.11 2.64 0 1.56 1.13 3.06 1.29 3.27.16.21 2.23 3.41 5.41 4.78.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.15-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37Z"/></svg>;
const pages=[['Home','/','home'],['About Us','/about','info'],['Plants','/plants','leaf'],['Gardening','/gardening','sprout'],['Gallery','/gallery','images'],['Blog','/blog','book'],['Contact Us','/contact','contact']];
const fade={hidden:{opacity:0,y:24},show:{opacity:1,y:0,transition:{duration:.65,ease:[.22,1,.36,1]}}};
function App(){
 const reduceMotion=useReducedMotion();
 const [path,setPath]=useState(window.location.pathname.replace(/\/$/,'')||'/');
 const [menuOpen,setMenuOpen]=useState(false); const [activePhoto,setActivePhoto]=useState(null);
 useEffect(()=>{const pop=()=>{setPath(window.location.pathname.replace(/\/$/,'')||'/');setMenuOpen(false)};window.addEventListener('popstate',pop);return()=>window.removeEventListener('popstate',pop)},[]);
 const go=(e,to)=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();history.pushState({},'',to);setPath(to);setMenuOpen(false);setActivePhoto(null);window.scrollTo({top:0,behavior:'smooth'})};
 const current=pages.find(p=>p[1]===path)||pages[0];
 useEffect(()=>{const desc={ '/':'Explore Sai Mahalakshmi Gardens in Kadiyam. Discover plants, gardening inspiration and garden photographs.','/about':'Learn about Sai Mahalakshmi Gardens, guided by P. Appanna (Paidi Appanna) in Kadiyam.','/plants':'Explore indoor, outdoor, flowering and fruit plant categories at Sai Mahalakshmi Gardens.','/gardening':'Discover gardening essentials, plant care guidance and services at Sai Mahalakshmi Gardens.','/gallery':'View real garden photographs from Sai Mahalakshmi Gardens in Kadiyam.','/blog':'Read practical gardening tips and plant care articles from Sai Mahalakshmi Gardens.','/contact':'Contact Sai Mahalakshmi Gardens in Kadiyam. Call, WhatsApp or get directions.'};document.title=`${current[0]} | Sai Mahalakshmi Gardens`;let m=document.querySelector('meta[name="description"]');if(m)m.content=desc[path]||desc['/'];},[path,current]);
 const Link=({to='/',children,...props})=><a href={to} onClick={e=>go(e,to)} {...props}>{children}</a>;
 const Header=()=> <header className="header"><Link className="brand" to="/" aria-label="Sai Mahalakshmi Gardens home"><img className="brand-logo" src={brandLogo} alt=""/><span className="brand-copy"><strong>SAI MAHALAKSHMI</strong><small>GARDENS</small></span></Link><button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen?<X/>:<Menu/>}</button><nav className={menuOpen?'nav nav-open':'nav'}>{pages.map(([label,url])=><Link key={url} to={url} className={path===url?'active':''}>{label}</Link>)}</nav></header>;
 const Footer=()=> <footer className="footer luxury-footer">
   <div className="luxury-footer-shell">
     <section className="luxury-footer-hero" aria-label="Sai Mahalakshmi Gardens">
       <motion.div className="luxury-footer-copy" variants={fade} initial={reduceMotion?'show':'hidden'} whileInView="show" viewport={{once:true,amount:.15}}>
         <Link className="luxury-footer-brand" to="/" aria-label="Sai Mahalakshmi Gardens home">
           <img src={brandLogo} alt="" width="76" height="76"/>
           <span>SAI MAHALAKSHMI<strong>GARDENS</strong></span>
         </Link>
         <h2 className="luxury-footer-tagline">Grow a Little Joy.<br/><em>Bring Home a Little Green.</em></h2>
         <p className="luxury-footer-description">Discover ornamental, flowering and fruit plants, with inspiration for thoughtful gardens and greener outdoor spaces.</p>
         <div className="luxury-footer-actions">
           <a className="luxury-footer-button luxury-footer-whatsapp" href={waUrl} target="_blank" rel="noreferrer"><WhatsAppIcon size={18}/> WhatsApp Us</a>
           <a className="luxury-footer-button luxury-footer-call" href={`tel:${phone1}`}><PhoneCall size={17}/> Call Us</a>
         </div>
       </motion.div>
       <motion.div className="luxury-footer-landscape" variants={fade} initial={reduceMotion?'show':'hidden'} whileInView="show" viewport={{once:true,amount:.15}} transition={{delay:.12}}>
         <img src={nursery9} alt="A garden path surrounded by tropical plants at Sai Mahalakshmi Gardens" loading="lazy" decoding="async" width="1600" height="1200"/>
         <div className="luxury-footer-landscape-content">
           <span className="luxury-footer-eyebrow">GARDENING · LANDSCAPING · LIVING GREEN</span>
           <h2>We Don't Just Grow Plants,<strong>We Create Beautiful Spaces.</strong></h2>
           <Link className="luxury-footer-landscape-cta" to="/gardening">Explore Our Landscaping <ArrowUpRight size={16}/></Link>
         </div>
       </motion.div>
     </section>
     <div className="luxury-footer-divider" aria-hidden="true">
       <svg viewBox="0 0 1440 118" preserveAspectRatio="none">
         <path className="luxury-divider-line" d="M0 62 C155 10 260 111 430 65 S710 18 875 63 S1170 112 1440 35"/>
         <path className="luxury-divider-leaf luxury-divider-leaf-one" d="M196 43 C173 15 153 24 149 29 C158 51 177 57 196 43Z"/>
         <path className="luxury-divider-leaf luxury-divider-leaf-two" d="M493 49 C513 25 533 31 539 36 C529 55 510 61 493 49Z"/>
         <path className="luxury-divider-leaf luxury-divider-leaf-three" d="M782 45 C758 19 739 27 735 32 C745 53 764 59 782 45Z"/>
         <path className="luxury-divider-leaf luxury-divider-leaf-four" d="M1087 71 C1107 46 1127 52 1133 57 C1123 76 1104 82 1087 71Z"/>
         <path className="luxury-divider-leaf luxury-divider-leaf-five" d="M1295 56 C1272 30 1253 38 1249 43 C1259 64 1278 70 1295 56Z"/>
       </svg>
     </div>
     <div className="luxury-footer-columns">
       <section className="luxury-footer-column">
         <h3>Explore</h3>
         <nav className="luxury-footer-navigation" aria-label="Footer navigation">
           {pages.map(([label,url],index)=><Link className="luxury-footer-navigation-link" key={url} to={url}><span className="luxury-footer-number">0{index+1}</span><span>{label}</span><ArrowUpRight size={14}/></Link>)}
         </nav>
       </section>
       <section className="luxury-footer-column">
         <h3>Our Offerings</h3>
         <div className="luxury-footer-offerings">
           {[[nursery1,'Ornamental Plants','/plants'],[nursery2,'Flowering Plants','/plants'],[nursery5,'Fruit Plants','/plants'],[nursery4,'Landscaping Specialty','/gardening']].map(([image,label,url],index)=><Link className="luxury-footer-offering" to={url} key={label} aria-label={`Explore ${label}`}><img src={image} alt="" loading="lazy" decoding="async" width="640" height="480"/><span className="luxury-footer-offering-number">0{index+1}</span><span className="luxury-footer-offering-title">{label}</span><ArrowUpRight size={15}/></Link>)}
         </div>
       </section>
       <section className="luxury-footer-column luxury-footer-contact">
         <h3>Visit & Contact</h3>
         <a className="luxury-footer-contact-link luxury-footer-address" href={mapUrl} target="_blank" rel="noreferrer"><MapPin size={19}/><span>{address}<small>Get directions</small></span><ArrowUpRight size={14}/></a>
         <a className="luxury-footer-contact-link" href={`tel:${phone1}`}><PhoneCall size={18}/><span>{phone1}</span></a>
         <a className="luxury-footer-contact-link" href={`tel:${phone2}`}><PhoneCall size={18}/><span>{phone2}</span></a>
         <a className="luxury-footer-contact-link" href={`mailto:${email}`}><Mail size={18}/><span>{email}</span></a>
         <a className="luxury-footer-contact-link luxury-footer-contact-whatsapp" href={waUrl} target="_blank" rel="noreferrer"><WhatsAppIcon size={19}/><span>Message us on WhatsApp</span><ArrowUpRight size={14}/></a>
       </section>
     </div>
     <div className="luxury-footer-bottom"><Leaf size={17} aria-hidden="true"/><p>© 2026 Sai Mahalakshmi Gardens. All Rights Reserved.</p><span>ROOTED IN NATURE · GROWN WITH CARE</span></div>
   </div>
 </footer>;
 const PageHero=({image=nursery6})=><section className="page-hero" role="img" aria-label="Sai Mahalakshmi Gardens plants and garden" style={{backgroundImage:`linear-gradient(90deg,rgba(10,30,19,.28),rgba(10,30,19,.08)),url(${image})`}}/>;
 const PlantsHero=()=>{const [activeSlide,setActiveSlide]=useState(0);const [slideRatios,setSlideRatios]=useState({});const [aspectRatio,setAspectRatio]=useState(16/9);const reduceMotion=useReducedMotion();useEffect(()=>{if(reduceMotion)return undefined;const timer=window.setInterval(()=>setActiveSlide(current=>(current+1)%plantsBannerSlides.length),2500);return()=>window.clearInterval(timer)},[reduceMotion]);useEffect(()=>{if(slideRatios[activeSlide])setAspectRatio(slideRatios[activeSlide])},[activeSlide,slideRatios]);return <section className="page-hero plants-page-hero" role="img" aria-label="Plants at Sai Mahalakshmi Gardens" style={{aspectRatio}}><div className="plants-page-hero-slides">{plantsBannerSlides.map((image,index)=><img key={image} src={image} alt="" className={activeSlide===index?'active':''} loading="eager" aria-hidden={activeSlide!==index} onLoad={event=>{const img=event.currentTarget;setSlideRatios(current=>({...current,[index]:img.naturalWidth/img.naturalHeight}))}}/>)}</div></section>}
 const SectionTitle=({eyebrow,title,copy})=><div className="section-heading"><div><span className="section-index">{eyebrow}</span><h2>{title}</h2></div>{copy&&<p>{copy}</p>}</div>;
 const Home=()=> <>
   <HomeBanner slides={homeBannerSlides}/>
   <section className="home-intro section-pad">
     <div>
       <span className="section-index">A PLACE FOR PLANT LOVERS</span>
       <h2>Every plant has a place.<br/><em>Every space can bloom.</em></h2>
     </div>
     <p>Sai Mahalakshmi Gardens is a welcoming green space in Kadiyam, led by P. Appanna (Paidi Appanna). Explore our garden, discover plants for your spaces and find inspiration for a greener everyday life.</p>
     <Link className="text-link" to="/about">Get to know us <ArrowUpRight size={16}/></Link>
   </section>
   <section className="home-categories section-pad">
     <SectionTitle eyebrow="01 — EXPLORE THE GARDEN" title={<>Find your kind<br/><em>of green.</em></>} copy="Explore plant categories and connect with us to check current varieties and availability."/>
     <div className="category-grid">
       {[[nursery1,'Indoor plants','Leafy companions for your favourite corners.'],[nursery7,'Outdoor plants','Greenery to bring your outdoor spaces to life.'],[nursery3,'Flowering plants','Colour and character for your garden.'],[nursery8,'Fruit plants','Grow towards a garden that gives back.']].map(([img,name,description],index)=><Link to="/plants" className="category-card" key={name}><img src={img} alt={name}/><span>0{index+1}</span><div><h3>{name}</h3><p>{description}</p></div></Link>)}
     </div>
   </section>
   <section className="home-gallery section-pad">
     <SectionTitle eyebrow="02 — FROM OUR GARDEN" title={<>A glimpse of our<br/><em>green world.</em></>} copy="Real photographs from Sai Mahalakshmi Gardens."/>
     <div className="mini-gallery">{photos.slice(0,4).map((photo,index)=><img key={photo} src={photo} alt={`Garden view ${index+1}`} loading="lazy"/>)}</div>
     <Link className="text-link" to="/gallery">Explore the gallery <ArrowUpRight size={16}/></Link>
   </section>
   <section className="map-section">
     <div>
       <span className="section-index">FIND US IN KADIYAM</span>
       <h2>Visit Sai Mahalakshmi Gardens.</h2>
       <p>Near Bharath Petrol Bunk, Veeravaram Road, Kadiyam.</p>
       <a className="text-link" href={mapUrl} target="_blank" rel="noreferrer">Open directions in Google Maps <ArrowUpRight size={16}/></a>
     </div>
     <iframe title="Sai Mahalakshmi Gardens location map" src={`https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade"/>
   </section>
 </>;
 const About=()=> <>
   <PageHero eyebrow="MORE THAN A NURSERY" title={<>We Bring Nature<br/><em>to Life.</em></>} sub="Beauty, greenery and a little happiness for every garden and every space." image={nursery2}/>
   <section className="about-story section-pad">
     <div>
       <span className="section-index">01 — ABOUT SAI MAHALAKSHMI GARDENS</span>
       <h2>Growing Greener Spaces,<br/><em>One Garden at a Time.</em></h2>
       <p>Welcome to <strong>Sai Mahalakshmi Gardens</strong> – where every plant brings beauty, every garden tells a story, and every green space creates a little happiness.</p>
       <p>Located in Kadiyam, Andhra Pradesh, we are a destination for plant lovers, home gardeners and anyone who dreams of living closer to nature.</p>
       <p>Led by <strong>{ownerName}</strong>, we offer a beautiful collection of ornamental, flowering, indoor, outdoor and fruit plants, along with inspiration for creating greener and more beautiful surroundings.</p>
       <p>From a small balcony garden to a beautifully designed outdoor landscape, we help you discover the right greenery for every space.</p>
       <div className="owner-card"><span className="owner-icon"><Sprout/></span><div><small>FOUNDER</small><strong>{ownerName}</strong></div></div>
     </div>
      <div className="story-photo"><img src={aboutGarden} alt="Plant and flower garden at Sai Mahalakshmi Gardens"/></div>
   </section>
   <section className="about-purpose section-pad">
     <article>
       <span className="section-index">02 — OUR STORY</span>
       <h2>Every Garden Begins<br/><em>with a Dream.</em></h2>
       <p>What begins with a love for plants grows into a passion for creating beautiful green spaces. At Sai Mahalakshmi Gardens, we bring together a diverse range of plants and gardening inspiration to help people make their surroundings more vibrant, refreshing and full of life.</p>
       <p>We welcome everyone, from first-time plant buyers to passionate garden enthusiasts, to explore the beauty of nature.</p>
     </article>
     <div className="purpose-grid">
       <article>
         <span className="section-index">OUR VISION</span>
         <h3>A Greener Tomorrow, One Garden at a Time.</h3>
         <p>Our vision is to inspire a greener and more beautiful world by making plants and nature an essential part of everyday life.</p>
         <p>We aspire to create a place where everyone can discover the joy of gardening and transform ordinary spaces into refreshing natural environments.</p>
       </article>
       <article>
         <span className="section-index">OUR MISSION</span>
         <h3>Growing Plants. Creating Greener Possibilities.</h3>
         <p>Our mission is to provide a diverse collection of quality plants, inspire creative gardening and offer thoughtful landscaping solutions for different spaces.</p>
         <p>Through friendly guidance, plant variety and a passion for nature, we make gardening accessible and enjoyable.</p>
       </article>
     </div>
   </section>
   <section className="values-band">
     <div><Leaf/><h3>A World of Greenery</h3><p>Discover ornamental, flowering, indoor, outdoor and fruit plants for beauty and freshness.</p></div>
     <div><Sprout/><h3>Landscaping Specialty</h3><p>Explore creative landscaping ideas and solutions for beautiful outdoor environments.</p></div>
     <div><Flower2/><h3>Personal Guidance</h3><p>Get friendly guidance to find plants suited to your space, preferences and interests.</p></div>
     <div><Trees/><h3>Nature for Every Space</h3><p>From compact balconies and interiors to spacious gardens and outdoor landscapes.</p></div>
   </section>
   <section className="about-roots section-pad">
     <div>
       <span className="section-index">03 — OUR ROOTS</span>
       <h2>Driven by Passion.<br/><em>Rooted in Nature.</em></h2>
     </div>
     <div className="roots-copy">
       <strong>{ownerName}</strong>
       <small>FOUNDER — SAI MAHALAKSHMI GARDENS</small>
       <p>With a passion for plants and greener surroundings, our founder welcomes plant lovers and gardening enthusiasts to explore our garden and discover new possibilities for their spaces.</p>
     </div>
   </section>
 </>;
 const Plants=()=> <><PlantsHero/><section className="plants-page section-pad"><SectionTitle eyebrow="01 — PLANT COLLECTIONS" title={<>A little green goes<br/><em>a long way.</em></>} copy="Browse our plant categories. Specific varieties and seasonal availability can be confirmed directly with the nursery."/><div className="plant-category-grid">{[[nursery2,'Indoor Plants','Bring a fresh, natural feel to living rooms, balconies and workspaces.','LEAFY INDOOR FAVOURITES'],[nursery1,'Outdoor Plants','Explore greenery for entrances, pathways, open spaces and gardens.','GARDEN & LANDSCAPE GREENS'],[nursery7,'Flowering Plants','Add colour and seasonal interest to your garden and outdoor spaces.','COLOUR FOR YOUR GARDEN'],[nursery5,'Fruit Plants','Discover options for creating a home fruit garden. Ask us about available varieties.','GROW AT HOME']].map(([img,n,d,k],i)=><article className="plant-category" key={n}><div className="plant-category-image"><img src={img} alt={n}/><span>0{i+1}</span></div><div className="plant-category-copy"><small>{k}</small><h3>{n}</h3><p>{d}</p><a href={waUrl} target="_blank" rel="noreferrer">Ask about availability <ArrowUpRight size={15}/></a></div></article>)}</div><p className="availability-note"><Leaf size={15}/> Plant varieties, sizes and availability may change. Please contact us before visiting for a specific plant.</p></section></>;
 const Gardening=()=> <><PageHero eyebrow="GARDENING · GROWING · CARING" title={<>Make room for<br/><em>more green.</em></>} sub="Ideas and essentials to help you care for the plants you love." image={nursery3}/><section className="gardening-content section-pad"><SectionTitle eyebrow="01 — GARDENING SUPPORT" title={<>A happier garden<br/><em>starts with care.</em></>} copy="Explore common gardening essentials and connect with us to discuss your needs. Product and service availability should be confirmed with the nursery."/><div className="garden-feature-grid"><article><span><Shovel/></span><h3>Gardening essentials</h3><p>Ask us about basic garden supplies and useful items for everyday plant care.</p></article><article><span><Droplets/></span><h3>Watering & care</h3><p>Build a simple watering routine suited to your plants, containers and growing conditions.</p></article><article><span><Sun/></span><h3>Plant placement</h3><p>Consider sunlight, shade and available space when choosing where to place your plants.</p></article><article><span><Trees/></span><h3>Garden planning</h3><p>Think about plant height, spacing, colour and the overall feel you want for your garden.</p></article></div></section><section className="garden-image-band"><img src={nursery9} alt="Rows of plants at the nursery"/><div><span className="section-index">A FEW SIMPLE HABITS</span><h2>Care for your plants.<br/><em>Enjoy the difference.</em></h2> <p>Observe your plants regularly, check soil moisture before watering and make sure each plant gets suitable light and room to grow.</p><a className="button button-cream" href={waUrl} target="_blank" rel="noreferrer">Ask us a question <WhatsAppIcon size={16}/></a></div></section></>;
 const Gallery=()=> <><PageHero eyebrow="A GLIMPSE OF OUR GARDEN" title={<>Nature, in its<br/><em>everyday beauty.</em></>} sub="Explore real photographs from Sai Mahalakshmi Gardens." image={nursery6}/><section className="gallery-page section-pad"><SectionTitle eyebrow="01 — GARDEN PHOTOGRAPHS" title={<>Take a walk<br/><em>through our greens.</em></>} copy="A collection of garden views, colourful foliage and plants growing in their natural setting. Select a photo to view it larger."/><div className="gallery-grid">{galleryPhotos.map(({src,alt},i)=><button className="gallery-item" key={src} onClick={()=>setActivePhoto(src)} aria-label={`View garden photograph ${i+1}`}><img src={src} alt={alt} loading="lazy"/><span className="gallery-open"><ArrowUpRight size={20}/></span></button>)}</div></section></>;
 const articles=[['A simple watering routine','Check the soil before watering instead of following a fixed schedule. Different plants, pot sizes and weather conditions can change how quickly soil dries.'],['Choosing the right spot for a plant','Notice how sunlight moves through your home or garden. Match a plant’s light needs to the location before you bring it home.'],['Give new plants time to settle','After bringing a plant home, let it adjust to its new surroundings. Avoid making several major changes at once and observe how it responds.'],['Keep an eye on leaves','Leaves can offer clues about plant health. Look for changes in colour, texture or growth and check light, watering and drainage.']];
 const Blog=()=> <><PageHero eyebrow="THE GREEN JOURNAL" title={<>Small tips for<br/><em>greener living.</em></>} sub="Simple ideas and practical reminders for everyday plant care." image={nursery5}/><section className="blog-page section-pad"><SectionTitle eyebrow="01 — GARDENING NOTES" title={<>Learn, grow<br/><em>and keep blooming.</em></>} copy="A few beginner-friendly reminders to help you care for plants at home. Plant-specific care can vary by variety and local conditions."/><div className="blog-grid">{articles.map(([title,body],i)=><article className="blog-card" key={title}><div className="blog-card-top"><span>0{i+1}</span><BookOpen/></div><small>PLANT CARE · GARDENING</small><h3>{title}</h3><p>{body}</p><a href={waUrl} target="_blank" rel="noreferrer">Ask the nursery <ArrowUpRight size={15}/></a></article>)}</div></section></>;
 const Contact=()=> <>
   <PageHero eyebrow="WE WOULD LOVE TO MEET YOU" title={<>Let's make life<br/><em>a little greener.</em></>} sub="Get in touch or plan a visit to Sai Mahalakshmi Gardens." image={nursery6}/>
   <section className="contact-page section-pad">
     <div className="contact-page-copy">
       <span className="section-index">01 — VISIT OUR GARDEN</span>
       <h2>Come by and<br/><em>say hello.</em></h2>
       <p>Explore the garden, see the plants in person and speak with P. Appanna (Paidi Appanna) about your plant requirements.</p>
       <div className="contact-details">
         <div className="contact-row"><span><MapPin/></span><div><small>OUR ADDRESS</small><strong>{address}</strong><a href={mapUrl} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={13}/></a></div></div>
         <div className="contact-row">
           <span><PhoneCall/></span>
           <div>
             <small>CALL US</small>
             <div className="contact-phone-list">
               <a href={`tel:${phone1}`}><PhoneCall size={14}/> {phone1}</a>
               <a href={`tel:${phone2}`}><PhoneCall size={14}/> {phone2}</a>
             </div>
           </div>
         </div>
         <div className="contact-row"><span><Sprout/></span><div><small>OWNER</small><strong>{ownerName}</strong></div></div>
         <div className="contact-row"><span><Mail/></span><div><small>EMAIL</small><strong><a href={`mailto:${email}`}>{email}</a></strong></div></div>
         <div className="contact-row"><span><ArrowUpRight/></span><div><small>WEBSITE</small><strong><a href={`https://${website}`} target="_blank" rel="noreferrer">{website}</a></strong></div></div>
       </div>
       <div className="contact-actions"><a className="button button-green" href={waUrl} target="_blank" rel="noreferrer"><WhatsAppIcon size={17}/> WhatsApp us <ArrowUpRight size={16}/></a><a className="button button-outline" href={mapUrl} target="_blank" rel="noreferrer"><PhoneCall size={17}/> Call us</a></div>
     </div>
     <div className="contact-photo"><img src={nursery11} alt="Sai Mahalakshmi Gardens roadside sign"/><div className="photo-caption">NEAR BHARATH PETROL BUNK · KADIYAM - 533126</div></div>
   </section>
   <section className="map-section"><div><span className="section-index">FIND YOUR WAY HERE</span><h2>Visit us in Kadiyam.</h2><p>We are near Bharath Petrol Bunk, Veeravaram Road.</p><a className="text-link" href={mapUrl} target="_blank" rel="noreferrer">Open directions in Google Maps <ArrowUpRight size={16}/></a></div><iframe title="Sai Mahalakshmi Gardens location map" src={`https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade"/></section>
 </>;
 const content={'/':<Home/>,'/about':<About/>,'/plants':<Plants/>,'/gardening':<Gardening/>,'/gallery':<Gallery/>,'/blog':<Blog/>,'/contact':<Contact/>};
 return <div className="site-shell"><Header/><main key={path}>{content[path]||content['/']}</main><Footer/><div className="floating-contact" aria-label="Quick contact"><a className="floating-call" href={`tel:${phone1}`} aria-label={`Call Sai Mahalakshmi Gardens at ${phone1}`}><PhoneCall size={21}/></a><a className="floating-wa" href={waUrl} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><WhatsAppIcon size={30}/></a></div>{activePhoto&&<div className="lightbox" role="dialog" aria-modal="true" onClick={()=>setActivePhoto(null)}><button className="lightbox-close" onClick={()=>setActivePhoto(null)} aria-label="Close image"><X/></button><img src={activePhoto} alt="Enlarged garden view"/></div>}</div>;
}
export default App;
