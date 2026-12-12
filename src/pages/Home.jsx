import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import { site, photos, videos } from '../data.js'

const words = ['CREATING.', 'INFLUENCING.', 'INSPIRING.']

export default function Home() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 700], [0, 140])
  const fade = useTransform(scrollY, [0, 500], [1, 0.2])
  return (
    <>
      <section className="hero">
        <motion.img src={site.heroImage} alt="" className="hero-bg" style={{ y, opacity: fade }} />
        <div className="hero-shade" />
        <div className="hero-inner">
          <motion.p className="hero-name" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8, duration: 0.8 }}>{site.name}</motion.p>
          <h1 className="hero-title" aria-label={site.tagline}>
            {words.map((w, i) => (
              <span className="mask" key={w}>
                <motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: 1.8 + i * 0.14, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>{w}</motion.span>
              </span>
            ))}
          </h1>
          <motion.p className="hero-intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5, duration: 0.8 }}>{site.intro}</motion.p>
          <motion.div className="cta-row" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.7, duration: 0.7 }}>
            <Link to="/photos" className="btn solid-white">Explore My Work <ArrowUpRight size={18} /></Link>
            <Link to="/contact" className="btn ghost">Let's Collaborate</Link>
          </motion.div>
        </div>
      </section>

      <section className="section wrap">
        <Reveal><h2 className="h2">Featured</h2></Reveal>
        <div className="featured">
          {photos.slice(0, 2).map((p, i) => (
            <Reveal key={p.id} delay={i * 0.12}>
              <Link to="/photos" className="tile"><img src={p.src} alt={p.title} /><span>{p.title}</span></Link>
            </Reveal>
          ))}
          <Reveal delay={0.24}>
            <Link to="/videos" className="tile wide"><img src={videos[0].image} alt={videos[0].title} /><span>{videos[0].title}</span></Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
