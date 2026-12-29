import { Link } from 'react-router-dom'
import Label from '../Label/Label'
import './PageHero.css'

/**
 * Opening block of every inner page.
 * `title` may be an array of lines; each line is revealed in turn.
 */
export default function PageHero({ crumbs = [], label, n, title, lede, aside, visual, children }) {
  const lines = Array.isArray(title) ? title : [title]
  return (
    <section className={`phero ${visual ? 'phero--visual' : ''}`}>
      <div className="phero__grid" aria-hidden="true"><span /><span /><span /></div>
      <div className="container phero__inner">
        <nav className="phero__crumbs meta" aria-label="Breadcrumb">
          <ol>
            <li><Link to="/">Home</Link></li>
            {crumbs.map((c) => (
              <li key={c.label}>{c.to ? <Link to={c.to}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>
            ))}
          </ol>
        </nav>
        <div className="phero__head">
          {label && <Label n={n}>{label}</Label>}
          <h1 className="phero__title" aria-label={lines.join(' ')}>
            {lines.map((l, i) => (
              <span key={i} className="phero__line" style={{ '--d': `${i * 90}ms` }} aria-hidden="true"><span>{l}</span></span>
            ))}
          </h1>
        </div>
        <div className="phero__foot">
          {lede && <p className="lede phero__lede">{lede}</p>}
          {aside && <div className="phero__aside">{aside}</div>}
        </div>
        {visual && <div className="phero__visual">{visual}</div>}
        {children}
      </div>
    </section>
  )
}
