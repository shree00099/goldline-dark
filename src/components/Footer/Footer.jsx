import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { company, publicEmails, currentYear } from '../../config/company'
import { categories } from '../../data/categories'
import './Footer.css'

const nav = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/products', label: 'Products' },
  { to: '/brands', label: 'Brands' },
  { to: '/why-goldline', label: 'Why Goldline' },
  { to: '/contact', label: 'Contact' },
]

export default function Footer() {
  const social = company.social.filter((s) => s.enabled)
  return (
    <footer className="foot">
      <div className="container">
        <div className="foot__top">
          <div className="foot__brand">
            <Link to="/" className="foot__logo" aria-label={`${company.legalName}, home`}>
              <img src="/images/brand/goldline-logo-light.png" alt="Goldline" width="298" height="75" loading="lazy" />
            </Link>
            <p className="foot__desc">
              B2B distributor of genuine IT products: computing, printing, storage, mobile and peripherals.
              Supplying businesses from {company.city} since {company.founded}.
            </p>
            <p className="meta foot__est">Est. {company.founded} · {company.city}, India</p>
          </div>

          <nav className="foot__col" aria-label="Footer">
            <h2 className="foot__h">Company</h2>
            <ul>{nav.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}</ul>
          </nav>

          <div className="foot__col">
            <h2 className="foot__h">Products</h2>
            <ul>{categories.map((c) => <li key={c.slug}><Link to={`/products/${c.slug}`}>{c.name}</Link></li>)}</ul>
          </div>

          <div className="foot__col foot__col--contact">
            <h2 className="foot__h">Contact</h2>
            <address>
              <p className="foot__addr">{company.address.lines.map((l) => <span key={l}>{l}</span>)}</p>
              <ul className="foot__lines">
                {company.phones.map((p) => (
                  <li key={p.id}><span className="meta">{p.label}</span><a href={p.href} className="num">{p.display}</a></li>
                ))}
                {publicEmails.map((e) => (
                  <li key={e.id}><span className="meta">{e.label}</span><a href={`mailto:${e.address}`}>{e.address}</a></li>
                ))}
              </ul>
            </address>
            {social.length > 0 && (
              <ul className="foot__social">
                {social.map((s) => (
                  <li key={s.id}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label} <ArrowUpRight size={14} aria-hidden="true" /></a></li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <p className="foot__word" aria-hidden="true">Goldline</p>

        <div className="foot__bar">
          <p>© {currentYear} {company.legalName}. All rights reserved.</p>
          <p>Product names and logos are trademarks of their respective owners.</p>
        </div>
      </div>
    </footer>
  )
}
