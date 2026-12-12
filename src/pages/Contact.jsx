import { Instagram, Mail } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import { site } from '../data.js'

export default function Contact() {
  return (
    <div className="wrap section top contact">
      <Reveal><h1 className="h1">Let's work together</h1></Reveal>
      <Reveal delay={0.1}><p className="lead">The fastest way to reach me is Instagram or email.</p></Reveal>
      <Reveal delay={0.2}>
        <div className="contact-row">
          <a className="btn solid-white big" href={site.instagramUrl} target="_blank" rel="noopener noreferrer"><Instagram size={20} /> Message on Instagram</a>
          <a className="btn ghost big" href={`mailto:${site.email}`}><Mail size={20} /> Send an email</a>
        </div>
      </Reveal>
      <Reveal delay={0.3}>
        <p className="muted">@{site.instagramUser} · {site.email}</p>
      </Reveal>
    </div>
  )
}
