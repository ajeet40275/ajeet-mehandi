import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight, faBars, faCirclePlay, faEnvelope, faHeart, faLocationDot, faPhone, faWandMagicSparkles, faXmark } from '@fortawesome/free-solid-svg-icons'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons'
import './App.css'

const faSparkles = faWandMagicSparkles

import heroBride from './assets/gallery/hero-bride.jpg'
import heroHands from './assets/gallery/hero-hands.jpg'
import gallery1 from './assets/gallery/gallery_traditional_intricate_1791803832929.jpg'
import gallery2 from './assets/gallery/gallery_symmetrical_palms_1791803890159.jpg'
import gallery3 from './assets/gallery/gallery_red_bridal_1791803843238.jpg'
import gallery4 from './assets/gallery/gallery_turquoise_bridal_1791803820256.jpg'
import gallery5 from './assets/gallery/gallery_open_palms_1791803856555.jpg'
import gallery6 from './assets/gallery/gallery_arm_design_1791803875379.jpg'
import correctAbout from './assets/correct/about.png'
import correctCatBridal from './assets/correct/cat-bridal.jpg'
import correctCatEngagement from './assets/correct/cat-engagement.jpg'
import correctCatFamily from './assets/correct/cat-family.jpg'
import correctStyleTraditional from './assets/correct/style-traditional.jpg'
import correctStyleArabic from './assets/correct/style-arabic.jpg'
import correctPkgSignature from './assets/correct/pkg-signature.jpg'
import correctPkgRoyal from './assets/correct/pkg-royal.jpg'
import UpgradedGallery from './components/UpgradedGallery'
import UpgradedFooter from './components/UpgradedFooter'

gsap.registerPlugin(ScrollTrigger)

const business = { name: 'Vikas Mehandi Art', owner: 'Ajeet Singh Nayak', phones: ['7310817906', '8532935131'], email: 'vikasmehandi402@gmail.com', address: 'Main Bazar, Old Comittee Chowk, Bahadurgarh, Haryana 124507' }
const whatsapp = `https://wa.me/91${business.phones[0]}?text=${encodeURIComponent('Hello Vikas Mehandi Art, I would like to enquire about an appointment.')}`
const services = [
  { number: '01', title: 'Bridal Mehndi', text: 'Story-led bridal designs with every detail made personal.', tag: 'Signature', image: gallery1 },
  { number: '02', title: 'Engagement & Roka', text: 'Elegant, lighter designs for the first beautiful celebration.', tag: 'New beginnings', image: gallery2 },
  { number: '03', title: 'Family Celebrations', text: 'Beautiful coordinated patterns for everyone you love.', tag: 'Together', image: gallery3 },
]
const gallery = [
  { image: gallery1, type: 'bridal', label: 'Intricate bridal story' }, { image: gallery2, type: 'minimal', label: 'Symmetry in bloom' },
  { image: gallery3, type: 'bridal', label: 'Red celebration' }, { image: gallery4, type: 'minimal', label: 'Modern turquoise mood' },
  { image: gallery5, type: 'festive', label: 'Open palm details' }, { image: gallery6, type: 'festive', label: 'Armlet florals' },
]

function AdditionalSections() {
  return <>
    <section className="categories-section section-pad"><div className="section-header gsap-reveal"><div><p className="eyebrow">For every kind of celebration</p><h2>Find your <em>moment</em></h2></div><p>Whether it is your big day or a beautiful day in between, there is a design language for it.</p></div><div className="category-grid">{['Bridal', 'Engagement', 'Family', 'Festive'].map((item, index) => <a className="category-card" href="#contact" key={item}><span>0{index + 1}</span><h3>{item}<br /><em>mehndi</em></h3><FontAwesomeIcon icon={faArrowRight} /></a>)}</div></section>
    <section className="packages-section section-pad"><div className="section-header gsap-reveal"><div><p className="eyebrow">Thoughtfully put together</p><h2>Bridal <em>packages</em></h2></div><p>Start with a clear direction, then make it entirely yours. Every package is tailored around your guest list and celebration.</p></div><div className="package-grid">{[['The Signature', 'For intimate bridal moments', 'Bridal hands · Bridal feet · Custom motifs'], ['The Royal', 'For a full wedding story', 'Bridal hands · Feet · Family add-ons · Custom motifs'], ['The Heirloom', 'For every beautiful detail', 'Complete wedding weekend · Guest team · Custom story']].map(([title, sub, details], index) => <article className={`package-card ${index === 1 ? 'featured' : ''}`} key={title}><span className="package-label">0{index + 1} / package</span><h3>{title}</h3><p>{sub}</p><div className="package-rule" /><small><FontAwesomeIcon icon={faWandMagicSparkles} /> {details}</small><a href="#contact">Enquire for this package <FontAwesomeIcon icon={faArrowRight} /></a></article>)}</div></section>
    <section className="journey-section section-pad"><div className="journey-visual"><div className="journey-circle"><span>✦</span><b>natural<br />henna</b></div></div><div className="journey-copy gsap-reveal"><p className="eyebrow">The sacred mehndi journey</p><h2>Pure at every<br /><em>step.</em></h2><p>Good mehndi begins long before it touches your hands. We use carefully prepared, natural henna and give the paste time to release its deepest, warmest colour.</p><div className="journey-list"><div><span>01</span><strong>Pure henna leaves</strong><small>Selected for quality and colour.</small></div><div><span>02</span><strong>A blessed blend</strong><small>Prepared fresh for your celebration.</small></div><div><span>03</span><strong>Ready for beauty</strong><small>Applied with patience and care.</small></div></div></div></section>
    <section className="styles-section section-pad"><div className="section-header gsap-reveal"><div><p className="eyebrow">A signature for every bride</p><h2>Choose a <em>feeling</em></h2></div></div><div className="style-list">{['Traditional storytelling', 'Modern minimal', 'Portrait details', 'Arabic florals', 'Custom design'].map((style, index) => <a href="#gallery" key={style}><span>0{index + 1}</span><strong>{style}</strong><FontAwesomeIcon icon={faArrowRight} /></a>)}</div></section>
    <section className="about-section section-pad"><div className="about-studio-image"><img src={correctAbout} alt="Vikas Mehandi Art studio story" /></div><div className="about-copy gsap-reveal"><p className="eyebrow">About the studio</p><h2>Rooted in tradition.<br /><em>Drawn for today.</em></h2><p>Vikas Mehandi Art is a Bahadurgarh studio built around one simple belief: the most beautiful designs are the ones that mean something. Led by <strong>{business.owner}</strong>, every celebration is treated as a collaboration—not a catalogue.</p><div className="about-signature">Ajeet Singh Nayak <small>Founder & Mehndi Artist</small></div></div></section>
    <section className="cta-section section-pad"><p className="eyebrow">Your celebration starts here</p><h2>Let’s draw something<br /><em>unforgettable.</em></h2><a className="button button-gold" href="#contact">Check your date <FontAwesomeIcon icon={faArrowRight} /></a></section>
  </>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [currentPage, setCurrentPage] = useState(() => window.location.hash.replace('#', '') || 'home')
  const [galleryFilter, setGalleryFilter] = useState('all')
  const [selectedImage, setSelectedImage] = useState(null)
  const filteredGallery = useMemo(() => galleryFilter === 'all' ? gallery : gallery.filter((item) => item.type === galleryFilter), [galleryFilter])

  useEffect(() => {
    const markImagesLazy = () => document.querySelectorAll('img').forEach((image) => {
      image.loading = 'lazy'
      image.decoding = 'async'
    })
    markImagesLazy()
    const observer = new MutationObserver(markImagesLazy)
    observer.observe(document.body, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [currentPage])

  useEffect(() => {
    const syncPage = () => setCurrentPage(['gallery', 'services', 'about', 'contact'].includes(window.location.hash.slice(1)) ? window.location.hash.slice(1) : 'home')
    window.addEventListener('popstate', syncPage)
    window.addEventListener('hashchange', syncPage)
    return () => { window.removeEventListener('popstate', syncPage); window.removeEventListener('hashchange', syncPage) }
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.gsap-reveal').forEach((el) => gsap.fromTo(el, { y: 42, opacity: 0 }, { y: 0, opacity: 1, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 86%', once: true } }))
      if (document.querySelector('.hero-orbit')) gsap.to('.hero-orbit', { rotation: 360, duration: 26, ease: 'none', repeat: -1 })
      if (document.querySelector('.hero-photo-main')) gsap.to('.hero-photo-main', { y: -14, duration: 3.8, ease: 'sine.inOut', repeat: -1, yoyo: true })
    })
    return () => ctx.revert()
  }, [])
  useEffect(() => { document.body.style.overflow = menuOpen || selectedImage ? 'hidden' : ''; return () => { document.body.style.overflow = '' } }, [menuOpen, selectedImage])
  const navTo = (id) => { const page = id.replace('#', ''); setMenuOpen(false); setCurrentPage(['gallery', 'services', 'about', 'contact'].includes(page) ? page : 'home'); window.history.pushState(null, '', id); window.scrollTo({ top: 0, behavior: 'smooth' }) }

  return <div className="site-shell">
    <div className="grain" aria-hidden="true" />
    <header className="site-header">
      <a className="brand" href="#home" onClick={(e) => { e.preventDefault(); navTo('#home') }}><span className="brand-mark"><FontAwesomeIcon icon={faHeart} /></span><span><strong>Vikas</strong> <em>Mehandi Art</em></span></a>
      <nav className="desktop-nav" aria-label="Primary navigation">{[['Home', '#home'], ['Services', '#services'], ['Gallery', '#gallery'], ['About', '#about'], ['Contact', '#contact']].map(([label, href]) => <a key={label} href={href} onClick={(e) => { e.preventDefault(); navTo(href) }}>{label}</a>)}</nav>
      <div className="header-actions"><a className="icon-link" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><FontAwesomeIcon icon={faWhatsapp} /></a><a className="header-cta" href="#contact" onClick={(e) => { e.preventDefault(); navTo('#contact') }}>Book your date <FontAwesomeIcon icon={faArrowRight} /></a><button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu"><FontAwesomeIcon icon={menuOpen ? faXmark : faBars} /></button></div>
    </header>
    <AnimatePresence>{menuOpen && <motion.div className="mobile-menu" initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}>{['Home', 'Services', 'Gallery', 'About', 'Contact'].map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={(e) => { e.preventDefault(); navTo(`#${item.toLowerCase()}`) }}>{item}</a>)}<a className="button button-gold" href="#contact" onClick={(e) => { e.preventDefault(); navTo('#contact') }}>Book an appointment <FontAwesomeIcon icon={faArrowRight} /></a></motion.div>}</AnimatePresence>

    <main>{currentPage !== 'home' ? (currentPage === 'gallery' ? <UpgradedGallery /> : currentPage === 'services' ? <ServicesView /> : currentPage === 'about' ? <AboutView /> : <><EnhancedContactView /><section className="contact-map-section"><div className="contact-map-heading"><p className="eyebrow">Find the studio</p><h2>Come say <em>hello.</em></h2></div><div className="contact-map-frame"><iframe title="Vikas Mehandi Art location map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3522.7843814908197!2d76.92904188862062!3d28.68970833024881!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d0947400db549%3A0x8aae0d53fc26434e!2sVikas%20Mehandi%20Art!5e1!3m2!1sen!2sin!4v1798269783014!5m2!1sen!2sin" width="600" height="450" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" /></div></section></>) : <>
      <section id="home" className="hero-section"><div className="hero-copy"><p className="eyebrow"><span className="eyebrow-line" /> Bahadurgarh · Haryana</p><h1>Where your <span>story</span><br /> becomes <i>art.</i></h1><p className="hero-description">Timeless mehndi, drawn with intention. For brides, families, and the celebrations that stay with you long after the music fades.</p><div className="hero-actions"><a className="button button-dark" href="#contact">Plan your mehndi <FontAwesomeIcon icon={faArrowRight} /></a><a className="text-link" href="#gallery"><FontAwesomeIcon icon={faCirclePlay} /> Explore the artistry</a></div><div className="hero-proof"><div className="avatar-stack"><span>V</span><span>M</span><span>♡</span></div><p><strong>Made for your moment</strong><br /><small>Traditional craft · personal detail</small></p></div></div><div className="hero-visual"><div className="hero-aura" /><div className="hero-orbit"><span /><span /><span /></div><div className="hero-photo-main"><img src={heroBride} alt="Bridal mehndi detail" /></div><div className="hero-photo-small"><img src={heroHands} alt="Intricate henna on hands" /></div><div className="hero-note"><FontAwesomeIcon icon={faSparkles} /><span>Hand drawn<br /><b>with love</b></span></div><div className="hero-year">EST.<br /><b>2008</b></div></div><div className="scroll-cue"><span>Scroll to explore</span><i /></div></section>
      {/* <section className="marquee-strip" aria-label="Studio values"><div className="marquee-track"><span className="marquee-copy">Bridal stories <b>✦</b> Natural henna <b>✦</b> Bespoke details <b>✦</b> </span><span className="marquee-copy" aria-hidden="true">Bridal stories <b>✦</b> Natural henna <b>✦</b> Bespoke details <b>✦</b> </span></div></section> */}
      <section id="story" className="story-section section-pad"><div className="section-kicker"><span>01</span><i /> The Vikas promise</div><div className="story-grid"><div className="story-heading gsap-reveal"><p className="eyebrow">A little more than mehndi</p><h2>Crafted slowly.<br /><em>Remembered forever.</em></h2></div><div className="story-copy gsap-reveal"><p>Every celebration has a language of its own. We listen first, then turn your memories, symbols, and small details into patterns that feel unmistakably yours.</p><p>From the first cone to the final photograph, your experience is calm, considered, and completely personal.</p><a className="underlined-link" href="#contact">Meet your mehndi artist <FontAwesomeIcon icon={faArrowRight} /></a></div></div><div className="stat-row gsap-reveal"><div><strong>15<span>+</span></strong><small>Years of craft</small></div><div><strong>1k<span>+</span></strong><small>Celebrations inked</small></div><div><strong>100<span>%</span></strong><small>Natural henna</small></div><div className="stat-quote">“The smallest details make the biggest memories.”</div></div></section>
      <section id="services" className="services-section section-pad"><div className="section-header gsap-reveal"><div><p className="eyebrow">Designed for your day</p><h2>Signature <em>services</em></h2></div><p>From a quiet roka to an all-night bridal celebration, choose the feeling you want to carry.</p></div><div className="service-grid">{services.map((service, index) => <motion.article className="service-card" key={service.number} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .12 }} whileHover={{ y: -10 }}><div className="service-image"><img src={service.image} alt="" /><span>{service.tag}</span></div><div className="service-content"><span className="service-number">{service.number}</span><h3>{service.title}</h3><p>{service.text}</p><a href="#contact" aria-label={`Enquire about ${service.title}`}><FontAwesomeIcon icon={faArrowRight} /></a></div></motion.article>)}</div></section>
      <section id="gallery" className="gallery-section section-pad"><div className="section-header gsap-reveal"><div><p className="eyebrow">A glimpse of the work</p><h2>Made to be <em>felt</em></h2></div><div className="filter-tabs">{['all', 'bridal', 'minimal', 'festive'].map((filter) => <button key={filter} className={galleryFilter === filter ? 'active' : ''} onClick={() => setGalleryFilter(filter)}>{filter}</button>)}</div></div><motion.div className="gallery-grid" layout>{filteredGallery.map((item) => <motion.button className="gallery-tile" key={item.image} layout initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} onClick={() => setSelectedImage(item)}><img src={item.image} alt={item.label} /><span>{item.label} <FontAwesomeIcon icon={faArrowRight} /></span></motion.button>)}</motion.div><p className="gallery-note"><FontAwesomeIcon icon={faSparkles} /> Your photos will live here soon — this is a temporary preview gallery.</p></section>
      <AdditionalSections />
      <section className="experience-section section-pad"><div className="experience-card gsap-reveal"><div className="experience-copy"><p className="eyebrow">The experience</p><h2>From cone to<br /><em>celebration.</em></h2><p>There is an ease to the process when every detail is taken care of. Tell us your date, your dream, and the stories you want hidden in the design.</p><a className="button button-gold" href="#contact">Start a conversation <FontAwesomeIcon icon={faArrowRight} /></a></div><div className="steps"><div><span>01</span><strong>Share your vision</strong><p>A quick conversation to understand your event.</p></div><div><span>02</span><strong>Choose your style</strong><p>We shape a design that feels like you.</p></div><div><span>03</span><strong>Make the memory</strong><p>Relax while your story comes to life.</p></div></div></div></section>
      <section className="testimonial-section section-pad"><div className="testimonial-mark">“</div><p className="eyebrow">Kind words</p><blockquote>“The design felt like it was made from our story. Every time I look at my hands, I find another little detail to love.”</blockquote><div className="testimonial-by"><span>R</span><p><strong>Riya & Arjun</strong><br /><small>Delhi · Bridal Mehndi</small></p><div className="stars">★★★★★</div></div></section>
      <section id="contact" className="contact-section section-pad"><div className="contact-intro gsap-reveal"><p className="eyebrow">Let’s make it memorable</p><h2>Your date is<br /><em>worth the detail.</em></h2><p>Tell us what you are celebrating and we will get back to you with availability and a thoughtful plan.</p></div><div className="contact-panel gsap-reveal"><a href={`tel:+91${business.phones[0]}`}><span><FontAwesomeIcon icon={faPhone} /></span><small>Call us</small><strong>{business.phones[0]}</strong></a><a href={`mailto:${business.email}`}><span><FontAwesomeIcon icon={faEnvelope} /></span><small>Email us</small><strong>{business.email}</strong></a><a href={whatsapp} target="_blank" rel="noreferrer"><span><FontAwesomeIcon icon={faWhatsapp} /></span><small>WhatsApp</small><strong>Start a chat <FontAwesomeIcon icon={faArrowRight} /></strong></a><div className="address-line"><FontAwesomeIcon icon={faLocationDot} /><p><strong>Visit the studio</strong><br />{business.address}</p></div></div></section>
    </>}</main>
    <UpgradedFooter />
    <AnimatePresence>{selectedImage && <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedImage(null)}><motion.div className="lightbox-inner" initial={{ scale: .92 }} animate={{ scale: 1 }} onClick={(e) => e.stopPropagation()}><button onClick={() => setSelectedImage(null)} aria-label="Close image"><FontAwesomeIcon icon={faXmark} /></button><img src={selectedImage.image} alt={selectedImage.label} /><p>{selectedImage.label}</p></motion.div></motion.div>}</AnimatePresence>
  </div>
}

const fullGallery = [
  ...gallery,
  { image: correctCatBridal, type: 'bridal', label: 'Bridal portrait details' },
  { image: correctCatEngagement, type: 'engagement', label: 'Engagement florals' },
  { image: correctCatFamily, type: 'festive', label: 'Family celebration' },
  { image: correctStyleTraditional, type: 'traditional', label: 'Traditional jali' },
  { image: correctStyleArabic, type: 'arabic', label: 'Arabic negative space' },
]

function PageHeading({ eyebrow, title, text }) {
  return <header className="page-heading"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{text && <p>{text}</p>}</header>
}

function GalleryView() {
  const [filter, setFilter] = useState('all')
  const [lightbox, setLightbox] = useState(null)
  const items = filter === 'all' ? fullGallery : fullGallery.filter((item) => item.type === filter)
  return <div className="dedicated-page gallery-page"><PageHeading eyebrow="Curated masterpieces" title={<>The Vikas <em>gallery.</em></>} text="Browse a living collection of bridal, engagement, traditional, and custom mehndi artistry." /><div className="page-filters">{['all', 'bridal', 'engagement', 'festive', 'traditional', 'arabic'].map((item) => <button className={filter === item ? 'active' : ''} onClick={() => setFilter(item)} key={item}>{item}</button>)}</div><div className="full-gallery-grid">{items.map((item) => <button className="full-gallery-card" onClick={() => setLightbox(item)} key={item.image}><img src={item.image} alt={item.label} /><span>{item.label}<FontAwesomeIcon icon={faArrowRight} /></span></button>)}</div>{lightbox && <div className="lightbox" onClick={() => setLightbox(null)}><div className="lightbox-inner" onClick={(e) => e.stopPropagation()}><button onClick={() => setLightbox(null)}><FontAwesomeIcon icon={faXmark} /></button><img src={lightbox.image} alt={lightbox.label} /><p>{lightbox.label}</p></div></div>}</div>
}

// Kept as a reference for the compact landing-page gallery; the dedicated gallery route uses UpgradedGallery.
void GalleryView

function ServicesView() {
  const cards = [{ title: 'Bridal Mehndi', text: 'Full bridal stories, personal motifs, and details that belong only to you.', image: correctPkgRoyal }, { title: 'Engagement & Roka', text: 'Refined, lighter designs for the first beautiful beginning.', image: correctPkgSignature }, { title: 'Family & Guests', text: 'Coordinated designs that make everyone feel part of the celebration.', image: correctCatFamily }, { title: 'Custom & Portraits', text: 'A favourite face, a shared memory, or a symbol with a secret meaning.', image: correctStyleArabic }]
  return <div className="dedicated-page"><PageHeading eyebrow="Designed around your day" title={<>Services with <em>soul.</em></>} text="Every booking is shaped around your event, your people, and the feeling you want your photographs to hold." /><div className="page-service-grid">{cards.map((card, index) => <article className="page-service-card" key={card.title}><img src={card.image} alt="" /><div><span>0{index + 1}</span><h2>{card.title}</h2><p>{card.text}</p><a href="#contact">Enquire now <FontAwesomeIcon icon={faArrowRight} /></a></div></article>)}</div><section className="page-banner"><p className="eyebrow">The Vikas way</p><h2>Careful hands.<br /><em>Beautiful memories.</em></h2><p>Natural henna, considered design, and a calm experience from your first message to the last photograph.</p></section></div>
}

function AboutView() {
  return <div className="dedicated-page about-page"><PageHeading eyebrow="The story behind the art" title={<>Rooted in tradition.<br /><em>Drawn for today.</em></>} text="Vikas Mehandi Art is a Bahadurgarh studio built around the belief that the most beautiful designs are the ones that mean something." /><section className="about-feature"><img src={correctAbout} alt="Vikas Mehandi Art story" /><div><p className="eyebrow">The artist's promise</p><h2>Every line has<br /><em>a reason.</em></h2><p>Led by <strong>{business.owner}</strong>, our studio turns memories, symbols, and small details into patterns that feel unmistakably yours.</p><p>We honour the patience of traditional henna while creating a modern, personal experience for brides, families, and celebrations across Bahadurgarh and beyond.</p><div className="about-facts"><span><b>15+</b> Years of craft</span><span><b>1k+</b> Celebrations</span><span><b>100%</b> Natural henna</span></div></div></section><section className="about-values"><div><span>01</span><h3>Listen first</h3><p>Your story leads the design.</p></div><div><span>02</span><h3>Draw with intention</h3><p>Details are never filler.</p></div><div><span>03</span><h3>Leave a memory</h3><p>The stain should outlast the day.</p></div></section></div>
}

function EnhancedContactView() {
  const [result, setResult] = useState('')
  const accessKey = '92276784-47c8-4e09-ad9b-4d9a3f1f7ee3'
  const today = new Date().toISOString().split('T')[0]
  const handleEmailSubmit = async (event) => {
    event.preventDefault()
    setResult('Sending enquiry…')
    const form = event.currentTarget
    const formData = new FormData(form)
    formData.append('access_key', accessKey)
    formData.append('subject', 'New Vikas Mehandi Art enquiry')
    formData.append('from_name', 'Vikas Mehandi Art website')
    try {
      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { Accept: 'application/json' }, body: formData })
      const data = await response.json()
      const apiMessage = data?.message || data?.body?.message
      setResult(data.success ? 'Enquiry sent successfully. We will contact you soon.' : `Web3Forms: ${apiMessage || `Request failed (${response.status})`}. Please use WhatsApp instead.`)
      if (data.success) form.reset()
    } catch (error) { setResult(`Network error: ${error.message || 'Web3Forms could not be reached'}. Please use WhatsApp instead.`) }
  }
  const handleWhatsAppSubmit = (event) => {
    const form = event.currentTarget.form
    if (!form.reportValidity()) return
    const details = Object.fromEntries(new FormData(form).entries())
    const message = `Hello Vikas Mehandi Art,\n\nI would like to enquire about an appointment.\n\nName: ${details.name}\nPhone: ${details.phone}\nEvent date: ${details.date}\nLocation: ${details.location}\nFunction type: ${details.function_type}\nMessage: ${details.message}\n\nPlease share availability and booking details.`
    window.open(`https://wa.me/91${business.phones[0]}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
  }
  return <div className="dedicated-page contact-page"><PageHeading eyebrow="Bookings & enquiries" title={<>Your date is <em>worth the detail.</em></>} text="Tell us what you are celebrating and we will get back to you with availability and a thoughtful plan." /><div className="contact-layout"><div className="contact-details"><a href={`tel:+91${business.phones[0]}`}><FontAwesomeIcon icon={faPhone} /><small>Call us</small><strong>{business.phones[0]}<br />{business.phones[1]}</strong></a><a href={`mailto:${business.email}`}><FontAwesomeIcon icon={faEnvelope} /><small>Email us</small><strong>{business.email}</strong></a><a href={whatsapp} target="_blank" rel="noreferrer"><FontAwesomeIcon icon={faWhatsapp} /><small>WhatsApp</small><strong>Start a conversation</strong></a><div className="contact-address"><FontAwesomeIcon icon={faLocationDot} /><p><strong>Visit the studio</strong><br />{business.address}</p></div></div><form className="enquiry-form" onSubmit={handleEmailSubmit}><p className="eyebrow">Begin your enquiry</p><label>Your name<input name="name" required placeholder="e.g. Riya Sharma" /></label><label>Phone number<input name="phone" type="tel" required placeholder="e.g. 7310817906" /></label><label>Event date<input name="date" type="date" min={today} required /></label><label>Event location<input name="location" required placeholder="Venue or city" /></label><label>Function type <span className="optional-label">(optional)</span><select name="function_type" defaultValue=""><option value="">Select a function</option><option>Bridal Mehndi</option><option>Engagement / Roka</option><option>Family Celebration</option><option>Festival / Guest Mehndi</option><option>Custom Design</option></select></label><label>Tell us about your celebration <span className="optional-label">(optional)</span><textarea name="message" placeholder="Tell us about your date, venue, and the kind of mehndi you are imagining..." /></label><div className="form-actions"><button className="button button-dark" type="submit">Send by email <FontAwesomeIcon icon={faEnvelope} /></button><button className="button button-whatsapp" type="button" onClick={handleWhatsAppSubmit}><FontAwesomeIcon icon={faWhatsapp} /> Send on WhatsApp</button></div>{result && <p className="form-success">{result}</p>}</form></div></div>
}

function ContactView() {
  const [sent, setSent] = useState(false)
  return <div className="dedicated-page contact-page"><PageHeading eyebrow="Bookings & enquiries" title={<>Your date is <em>worth the detail.</em></>} text="Tell us what you are celebrating and we will get back to you with availability and a thoughtful plan." /><div className="contact-layout"><div className="contact-details"><a href={`tel:+91${business.phones[0]}`}><FontAwesomeIcon icon={faPhone} /><small>Call us</small><strong>{business.phones[0]}<br />{business.phones[1]}</strong></a><a href={`mailto:${business.email}`}><FontAwesomeIcon icon={faEnvelope} /><small>Email us</small><strong>{business.email}</strong></a><a href={whatsapp} target="_blank" rel="noreferrer"><FontAwesomeIcon icon={faWhatsapp} /><small>WhatsApp</small><strong>Start a conversation</strong></a><div className="contact-address"><FontAwesomeIcon icon={faLocationDot} /><p><strong>Visit the studio</strong><br />{business.address}</p></div></div><form className="enquiry-form" onSubmit={(e) => { e.preventDefault(); setSent(true) }}><p className="eyebrow">Begin your enquiry</p><label>Your name<input required placeholder="e.g. Riya Sharma" /></label><label>Event date<input type="date" required /></label><label>Tell us about your celebration<textarea required placeholder="Tell us your date, venue, and the kind of mehndi you are imagining..." /></label><button className="button button-dark" type="submit">{sent ? 'Enquiry noted' : 'Send enquiry'} <FontAwesomeIcon icon={faArrowRight} /></button>{sent && <p className="form-success">Thank you — please also WhatsApp us for the fastest response.</p>}</form></div></div>
}

void ContactView

export default App
