import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from '../components/Reveal.jsx'
import PhotoLightbox from '../components/PhotoLightbox.jsx'
import { photos } from '../data.js'

export default function Photos() {
  const cats = useMemo(() => ['All', ...new Set(photos.map((p) => p.category))], [])
  const [cat, setCat] = useState('All')
  const [open, setOpen] = useState(null)
  const shown = photos.filter((p) => cat === 'All' || p.category === cat)
  return (
    <div className="wrap section top">
      <Reveal><h1 className="h1">Photos</h1></Reveal>
      <div className="filters" role="group" aria-label="Filter photos by category">
        {cats.map((c) => <button key={c} className={'filter' + (c === cat ? ' on' : '')} aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      <motion.div layout className="grid">
        <AnimatePresence mode="popLayout">
          {shown.map((p, i) => (
            <motion.button layout key={p.id} className="photo" onClick={() => setOpen(i)} aria-label={`Open ${p.title}`}
              initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.4 }}>
              <img src={p.src} alt={p.title} loading="lazy" />
              <span className="cap">{p.title}</span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>
      <AnimatePresence>{open !== null && <PhotoLightbox photos={shown} index={open} onClose={() => setOpen(null)} onChange={setOpen} />}</AnimatePresence>
    </div>
  )
}
