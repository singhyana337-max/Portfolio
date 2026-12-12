import { Link } from 'react-router-dom'
export default function NotFound() {
  return (
    <div className="wrap section top nf">
      <p className="nf-num">404</p>
      <h1 className="h2">This page doesn't exist.</h1>
      <Link to="/" className="btn solid-white">Back to home</Link>
    </div>
  )
}
