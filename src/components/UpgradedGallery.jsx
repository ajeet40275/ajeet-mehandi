import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight, faCheck, faChevronLeft, faChevronRight, faExternalLink, faMessage, faPlus, faTrash, faWandMagicSparkles, faXmark } from '@fortawesome/free-solid-svg-icons'
import { galleryCategories, galleryImages } from '../data/galleryImages'

const WHATSAPP_PHONE = '917310817906'
const faSparkles = faWandMagicSparkles
const RECOMMENDED_MAX_DESIGNS = 12

function absoluteImageUrl(src) {
  if (!src) return ''
  if (src.startsWith('http')) return src
  return new URL(src, window.location.origin).href
}

function generateWhatsAppUrl(items) {
  const message = items.map((item, index) => `${index + 1}. ${item.title} [${item.category}]\n${absoluteImageUrl(item.src)}`).join('\n\n')
  const text = `Hello Vikas Mehandi Art,\n\nI would like to enquire about these ${items.length} mehndi designs from your gallery:\n\n${message}\n\nPlease let me know the availability, pricing, and booking details.\n\nThank you.`
  const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`
  return { url, isTooLong: items.length > RECOMMENDED_MAX_DESIGNS || url.length > 3200 }
}

function GalleryCard({ item, selected, onToggle, onOpen, priority }) {
  return <article className={`gallery-card-full ${selected ? 'is-selected' : ''}`} tabIndex="0" role="button" onClick={() => onOpen(item)} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onOpen(item) } }}><div className="gallery-card-image"><img src={item.thumbnail} alt={item.alt} loading={priority ? 'eager' : 'lazy'} decoding="async" /><button type="button" aria-label={selected ? `Remove ${item.title}` : `Add ${item.title}`} onClick={(event) => { event.stopPropagation(); onToggle(item) }} className="gallery-select-button">{selected ? <FontAwesomeIcon icon={faCheck} /> : <FontAwesomeIcon icon={faPlus} />}</button></div><div className="gallery-card-meta"><span>{item.category}</span><small>{item.title}</small></div></article>
}

function GalleryLightbox({ images, index, selectedIds, onToggle, onClose, onNavigate }) {
  const touchStart = useRef(0)
  const current = images[index]
  const prev = useCallback(() => onNavigate((index - 1 + images.length) % images.length), [index, images.length, onNavigate])
  const next = useCallback(() => onNavigate((index + 1) % images.length), [index, images.length, onNavigate])
  useEffect(() => { const key = (event) => { if (event.key === 'Escape') onClose(); if (event.key === 'ArrowLeft') prev(); if (event.key === 'ArrowRight') next() }; window.addEventListener('keydown', key); return () => window.removeEventListener('keydown', key) }, [next, onClose, prev])
  if (!current) return null
  return <motion.div className="gallery-viewer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="dialog" aria-modal="true" onTouchStart={(event) => { touchStart.current = event.touches[0].clientX }} onTouchEnd={(event) => { const diff = touchStart.current - event.changedTouches[0].clientX; if (Math.abs(diff) > 45) diff > 0 ? next() : prev() }}><div className="viewer-top"><span>{index + 1} / {images.length}</span><strong>{current.title}</strong><div><button type="button" onClick={() => onToggle(current)}>{selectedIds.has(current.id) ? <><FontAwesomeIcon icon={faCheck} /> Selected</> : <><FontAwesomeIcon icon={faPlus} /> Select design</>}</button><button type="button" className="viewer-close" onClick={onClose} aria-label="Close viewer"><FontAwesomeIcon icon={faXmark} /></button></div></div><div className="viewer-main"><button className="viewer-nav" onClick={prev} aria-label="Previous design"><FontAwesomeIcon icon={faChevronLeft} /></button><img src={current.src} alt={current.alt} /><button className="viewer-nav" onClick={next} aria-label="Next design"><FontAwesomeIcon icon={faChevronRight} /></button></div><div className="viewer-thumbs">{images.map((item, thumbIndex) => <button type="button" className={thumbIndex === index ? 'active' : ''} key={item.id} onClick={() => onNavigate(thumbIndex)}><img src={item.thumbnail} alt="" />{selectedIds.has(item.id) && <FontAwesomeIcon icon={faCheck} />}</button>)}</div></motion.div>
}

function SelectionCart({ items, onRemove, onClear, onClose, onPreview }) {
  const [sent, setSent] = useState(false)
  const { url, isTooLong } = generateWhatsAppUrl(items)
  return <motion.div className="cart-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}><motion.aside className="selection-cart" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} onClick={(event) => event.stopPropagation()}><header><div><span className="cart-icon"><FontAwesomeIcon icon={faSparkles} /></span><div><h2>Your selected designs</h2><small>{items.length} {items.length === 1 ? 'design' : 'designs'} chosen for enquiry</small></div></div><button onClick={onClose} aria-label="Close selection cart"><FontAwesomeIcon icon={faXmark} /></button></header><div className="cart-body">{items.length === 0 ? <div className="cart-empty"><FontAwesomeIcon icon={faSparkles} /><h3>Your collection is empty</h3><p>Click the + button on any design to collect favourites for your WhatsApp consultation.</p></div> : <><div className="cart-toolbar"><span>Review your chosen items</span><button onClick={onClear}><FontAwesomeIcon icon={faTrash} /> Clear all</button></div>{isTooLong && <p className="cart-warning">Large selection detected. WhatsApp works best with up to {RECOMMENDED_MAX_DESIGNS} designs per message.</p>}<ul>{items.map((item, index) => <li key={item.id}><button className="cart-thumb" onClick={() => onPreview(item)}><img src={item.thumbnail} alt={item.title} /><b>#{index + 1}</b></button><div><strong>{item.title}</strong><span>{item.category}</span></div><button className="cart-remove" onClick={() => onRemove(item.id)} aria-label={`Remove ${item.title}`}><FontAwesomeIcon icon={faTrash} /></button></li>)}</ul></>}</div><footer><button className="whatsapp-send" disabled={!items.length} onClick={() => { window.open(url, '_blank', 'noopener,noreferrer'); setSent(true) }}><FontAwesomeIcon icon={faMessage} /> Send selected designs on WhatsApp <FontAwesomeIcon icon={faExternalLink} /></button>{sent && <p className="cart-sent">WhatsApp enquiry opened in a new tab.</p>}<small>Includes direct links to all {items.length} selected design photos.</small></footer></motion.aside></motion.div>
}

export default function UpgradedGallery() {
  const [category, setCategory] = useState('All Designs')
  const [selected, setSelected] = useState(new Map())
  const [viewer, setViewer] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)
  const filtered = useMemo(() => category === 'All Designs' ? galleryImages : galleryImages.filter((item) => item.category === category), [category])
  const toggle = useCallback((item) => setSelected((previous) => { const next = new Map(previous); next.has(item.id) ? next.delete(item.id) : next.set(item.id, item); return next }), [])
  const openItem = (item) => setViewer(filtered.findIndex((entry) => entry.id === item.id))
  useEffect(() => { document.body.style.overflow = viewer !== null || cartOpen ? 'hidden' : ''; return () => { document.body.style.overflow = '' } }, [viewer, cartOpen])
  return <div className="dedicated-page gallery-page raw-gallery-page"><div className="gallery-page-heading"><p className="eyebrow">Curated masterpieces · {filtered.length} designs</p><h1>Vikas Mehandi Art <em>gallery.</em></h1><p>Browse the complete collection, save the designs you love, and send one enquiry directly to WhatsApp.</p></div><div className="raw-gallery-filters">{galleryCategories.map((item) => <button key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{item === 'All Designs' ? 'All' : item}</button>)}</div><div className="raw-gallery-count"><span>{filtered.length} designs</span><button onClick={() => setCartOpen(true)}><FontAwesomeIcon icon={faSparkles} /> View selection <b>{selected.size}</b> <FontAwesomeIcon icon={faArrowRight} /></button></div><div className="raw-gallery-grid">{filtered.map((item, index) => <GalleryCard key={item.id} item={item} selected={selected.has(item.id)} onToggle={toggle} onOpen={openItem} priority={index < 8} />)}</div><AnimatePresence>{viewer !== null && <GalleryLightbox images={filtered} index={viewer} selectedIds={new Set(selected.keys())} onToggle={toggle} onClose={() => setViewer(null)} onNavigate={setViewer} />}{cartOpen && <SelectionCart items={Array.from(selected.values())} onRemove={(id) => setSelected((previous) => { const next = new Map(previous); next.delete(id); return next })} onClear={() => setSelected(new Map())} onClose={() => setCartOpen(false)} onPreview={(item) => { setViewer(filtered.findIndex((entry) => entry.id === item.id)); setCartOpen(false) }} />}</AnimatePresence></div>
}
