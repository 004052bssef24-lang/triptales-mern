import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="empty-state" aria-labelledby="not-found-title">
      <h1 id="not-found-title">Page not found</h1>
      <p>The page you requested does not exist.</p>
      <Link className="btn btn--primary" to="/">
        Go to home
      </Link>
    </section>
  )
}
