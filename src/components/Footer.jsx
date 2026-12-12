import { Link } from 'react-router-dom'
import { site } from '../data.js'
export default function Footer() {
  return (
    <footer className="footer">
      <Link to="/" className="brand">{site.name}</Link>
      <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
      <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer">@{site.instagramUser}</a>
    </footer>
  )
}
