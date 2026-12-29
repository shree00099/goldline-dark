import { Link } from 'react-router-dom'
import Seo from '../../components/Seo/Seo'
import Button from '../../components/Button/Button'
import Label from '../../components/Label/Label'
import { categories } from '../../data/categories'
import './NotFound.css'

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" path="/404" noindex description="The page you were looking for could not be found." />
      <section className="nf">
        <div className="container nf__grid">
          <div className="nf__copy">
            <p className="nf__code num" aria-hidden="true">404</p>
            <Label>Error 404</Label>
            <h1 className="nf__title">This page isn’t in our catalogue.</h1>
            <p className="lede">The link may be out of date, or the page may have moved. Try one of these instead.</p>
            <div className="nf__actions">
              <Button to="/">Back to home</Button>
              <Button to="/contact" variant="outline" arrow={false}>Contact us</Button>
            </div>
          </div>
          <nav aria-label="Product categories" className="nf__cats">
            <p className="meta">Browse products</p>
            <ul>
              {categories.map((c, i) => (
                <li key={c.slug}><Link to={`/products/${c.slug}`}><span className="num">{String(i + 1).padStart(2, '0')}</span>{c.name}</Link></li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </>
  )
}
