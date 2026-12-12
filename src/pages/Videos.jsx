import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Play, ExternalLink } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import VideoModal from '../components/VideoModal.jsx'
import { videos } from '../data.js'

export default function Videos() {
  const [active, setActive] = useState(null)
  return (
    <div className="wrap section top">
      <Reveal><h1 className="h1">Videos</h1></Reveal>
      <div className="vgrid">
        {videos.map((v) => (
          <Reveal key={v.id}>
            <article className="video">
              <button className="vthumb" onClick={() => setActive(v)} aria-label={`Play ${v.title}`}>
                <img src={v.image} alt={""} />
                <span className="play"><Play size={30}  /></span>
              </button>
              <div className="vmeta">
                <div><h2 className="h3">{v.title}</h2><p className="muted">{v.type}</p></div>
                <a className="link-line" href={v.externalUrl} target="_blank" rel="noopener noreferrer">Open external link <ExternalLink size={16} /></a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <AnimatePresence>{active && <VideoModal video={active} onClose={() => setActive(null)} />}</AnimatePresence>
    </div>
  )
}
