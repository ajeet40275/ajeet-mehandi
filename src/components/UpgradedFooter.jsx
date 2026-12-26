import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight, faClock, faEnvelope, faHeart, faLocationDot, faPhone, faShieldHeart } from '@fortawesome/free-solid-svg-icons'
import { faInstagram, faWhatsapp } from '@fortawesome/free-brands-svg-icons'

const business = {
  name: 'Vikas Mehandi Art',
  owner: 'Ajeet Singh Nayak',
  phones: ['7310817906', '8532935131'],
  address: 'Main Bazar, Old Comittee Chowk, Bahadurgarh, Haryana 124507',
  email: 'vikasmehandi402@gmail.com',
}

const whatsapp = `https://wa.me/91${business.phones[0]}?text=${encodeURIComponent('Hello Vikas Mehandi Art, I would like to enquire about your mehndi services and availability.')}`
const instagram = 'https://www.instagram.com/bridalmehandiartist_?knvt=MXRoMng3N3JhYjhzeQ=='

export default function UpgradedFooter() {
  return <footer className="raw-inspired-footer" aria-label="Site Footer">
    <div className="footer-glow" />
    <div className="footer-main">
      <div className="footer-story"><a className="footer-logo" href="#home"><span><FontAwesomeIcon icon={faHeart} /></span><strong>Vikas<br /><em>Mehandi Art</em></strong></a><p>Dedicated to the beautiful ritual of mehndi, blending timeless traditional detail with a personal touch for every bride, family, and celebration.</p><div className="footer-trust"><FontAwesomeIcon icon={faShieldHeart} /> 100% Natural Henna · Handcrafted with care</div></div>
      <div className="footer-column"><h3>Atelier</h3><a href="#about">Our story <FontAwesomeIcon icon={faArrowRight} /></a><a href="#services">Services <FontAwesomeIcon icon={faArrowRight} /></a><a href="#gallery">Gallery <FontAwesomeIcon icon={faArrowRight} /></a><a href="#home">The experience <FontAwesomeIcon icon={faArrowRight} /></a></div>
      <div className="footer-column"><h3>Client care</h3><div><strong>Booking & advance policy</strong><small>Advance amount is non-refundable.</small></div><div><strong>Henna purity promise</strong><small>Natural, chemical-free henna paste.</small></div><div><strong>On-location services</strong><small>Available across Bahadurgarh and beyond.</small></div></div>
      <div className="footer-column footer-contact"><h3>Private studio</h3><div className="footer-contact-row"><FontAwesomeIcon icon={faLocationDot} /><address>{business.address}</address></div><div className="footer-contact-row"><FontAwesomeIcon icon={faClock} /><span>10:00 AM – 9:00 PM<br />By appointment</span></div><div className="footer-contact-row"><FontAwesomeIcon icon={faPhone} /><span><a href={`tel:+91${business.phones[0]}`}>+91 {business.phones[0]}</a> / <a href={`tel:+91${business.phones[1]}`}>{business.phones[1]}</a></span></div><div className="footer-contact-row"><FontAwesomeIcon icon={faEnvelope} /><a href={`mailto:${business.email}`}>{business.email}</a></div><div className="footer-socials"><a href={whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp"><FontAwesomeIcon icon={faWhatsapp} /> WhatsApp</a><a href={instagram} target="_blank" rel="noreferrer" aria-label="Follow Vikas Mehandi Art on Instagram"><FontAwesomeIcon icon={faInstagram} /> Instagram</a></div></div>
    </div>
    <div className="footer-bottom"><p>© {new Date().getFullYear()} {business.name}. All rights reserved. · By {business.owner}</p><p>“Artistry in every stroke · elegance in every shade”</p></div>
  </footer>
}
