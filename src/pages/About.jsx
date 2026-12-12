import { motion, useScroll, useTransform } from 'framer-motion'
import Reveal from '../components/Reveal.jsx'
import { site } from '../data.js'

export default function About() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 600], [0, 50])
  const a = site.about
  return (
    <div className="wrap section top">
      <div className="split">
        <Reveal>
          <div className="portrait"><motion.img style={{ y }} src={site.portrait} alt={`Portrait placeholder of ${site.name}`} /></div>
        </Reveal>
        <div>
          <Reveal><h1 className="h1">About {site.name}</h1></Reveal>
          {a.story.map((t, i) => <Reveal key={i} delay={0.1 + i * 0.1}><p className="lead">{t}</p></Reveal>)}
          <Reveal delay={0.3}>
            <h2 className="h3">Niche and interests</h2>
            <ul className="chips">{a.niches.map((n) => <li key={n}>{n}</li>)}</ul>
          </Reveal>
        </div>
      </div>
      <Reveal><blockquote className="statement">{a.statement}</blockquote></Reveal>
      <dl className="stats">
        {a.stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}><div className="stat"><dd>{s.value}</dd><dt>{s.label}</dt></div></Reveal>
        ))}
      </dl>
    </div>
  )
}
