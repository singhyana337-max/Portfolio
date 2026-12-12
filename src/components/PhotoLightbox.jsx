import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function PhotoLightbox({ photos, index, onClose, onChange }) {
  const photo = photos[index]
  const prev = () => onChange((index - 1 + photos.length) % photos.length)
  const next = () => onChange((index + 1) % photos.length)
  useEffect(() => {
    const key = (e) => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowLeft') prev(); if (e.key === 'ArrowRight') next() }
    document.addEventListener('keydown', key); document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', key); document.body.style.overflow = '' }
  })
  return (
    <motion.div className="overlay" role="dialog" aria-modal="true" aria-label={photo.title}
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <button className="icon-btn close" aria-label="Close" onClick={onClose}><X /></button>
      {photos.length > 1 && <button className="icon-btn prev" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); prev() }}><ChevronLeft /></button>}
      <motion.figure key={photo.id} initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.92, opacity: 0 }}
        transition={{ duration: 0.35 }} onClick={(e) => e.stopPropagation()}>
        <img src={photo.src} alt={photo.title} />
        <figcaption>{photo.title}</figcaption>
      </motion.figure>
      {photos.length > 1 && <button className="icon-btn next" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); next() }}><ChevronRight /></button>}
    </motion.div>
  )
}
