import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import { collabs } from '../data.js'

export default function Collaborations() {
  return (
    <div className="wrap section top">
      <Reveal><h1 className="h1">Collaborations</h1></Reveal>
      <Reveal delay={0.1}><p className="lead">Placeholder partnerships. Replace these cards with your real campaigns.</p></Reveal>
      <div className="cards">
        {collabs.map((c, i) => (
          <Reveal key={c.brand} delay={i * 0.1}>
            <article className="card">
              <p className="logo-ph">{c.brand}</p>
              <h2 className="h3">{c.type}</h2>
              <p className="muted">{c.note}</p>
            </article>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <div className="cta-band">
          <h2 className="h2">Have a project in mind?</h2>
          <Link to="/contact" className="btn solid-white">Start a conversation</Link>
        </div>
      </Reveal>
    </div>
  )
}
