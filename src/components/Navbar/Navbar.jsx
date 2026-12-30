import { useEffect, useRef, useState, useId } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Phone, ArrowRight, ArrowUpRight } from 'lucide-react'
import { categories } from '../../data/categories'
import { company, primaryPhone } from '../../config/company'
import Button from '../Button/Button'
import './Navbar.css'

const links = [
  { to: '/about', label: 'About' },
  { to: '/products', label: 'Products', mega: true },
  { to: '/brands', label: 'Brands' },
  { to: '/why-goldline', label: 'Why Goldline' },
  { to: '/contact', label: 'Contact' },
]

function MegaVisual({ cat }) {
  if (cat.gallery) {
    return (
      <span className="mega__visual mega__visual--plate" aria-hidden="true">
        {cat.gallery.slice(0, 2).map((g) => <img key={g.src} src={g.src} alt="" width={g.width} height={g.height} loading="lazy" decoding="async" />)}
      </span>
    )
  }
  if (!cat.visual) return <span className="mega__visual mega__visual--type" aria-hidden="true">{cat.short}</span>
  return (
    <span className="mega__visual" aria-hidden="true">
      <img src={cat.visual.src} alt="" width={cat.visual.width} height={cat.visual.height} loading="lazy" decoding="async" />
    </span>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileProducts, setMobileProducts] = useState(false)
  const location = useLocation()
  const closeTimer = useRef(null)
  const hoverOpenedAt = useRef(0)
  const triggerRef = useRef(null)
  const headerRef = useRef(null)
  const megaId = useId()
  const sheetId = useId()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menus whenever the route changes (adjusting state during render, not in an effect).
  const routeKey = location.pathname + location.search
  const [lastRoute, setLastRoute] = useState(routeKey)
  if (routeKey !== lastRoute) {
    setLastRoute(routeKey)
    setMegaOpen(false)
    setMobileOpen(false)
    setMobileProducts(false)
  }

  // Escape / outside click for the mega menu.
  useEffect(() => {
    if (!megaOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMegaOpen(false)
        triggerRef.current?.focus()
      }
    }
    const onClick = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) setMegaOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onClick)
    }
  }, [megaOpen])

  // Lock page scroll behind the mobile sheet.
  useEffect(() => {
    document.documentElement.classList.toggle('no-scroll', mobileOpen)
    if (!mobileOpen) return
    const onKey = (e) => e.key === 'Escape' && setMobileOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  const openMega = (e) => {
    clearTimeout(closeTimer.current)
    if (e?.pointerType === 'mouse' && !megaOpen) hoverOpenedAt.current = e.timeStamp
    setMegaOpen(true)
  }
  // A mouse click lands just after hover has already opened the menu; don't let it toggle closed.
  const onTriggerClick = (e) => {
    if (megaOpen && e.timeStamp - hoverOpenedAt.current < 600) return
    setMegaOpen((v) => !v)
  }
  const scheduleClose = () => {
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setMegaOpen(false), 140)
  }

  const productsActive = location.pathname.startsWith('/products')

  return (
    <header
      ref={headerRef}
      className={`nav ${scrolled ? 'is-scrolled' : ''} ${megaOpen ? 'is-mega' : ''} ${mobileOpen ? 'is-sheet' : ''}`}
    >
      <div className="container nav__inner">
        <Link to="/" className="nav__logo" aria-label={`${company.legalName}, home`}>
          <img src="/images/brand/goldline-logo-light.png" alt="Goldline" width="298" height="75" />
        </Link>

        <nav className="nav__main" aria-label="Main">
          <ul className="nav__list">
            {links.map((l) =>
              l.mega ? (
                <li key={l.to} className="nav__item" onPointerEnter={openMega} onPointerLeave={scheduleClose}>
                  <button
                    ref={triggerRef}
                    type="button"
                    className={`nav__link nav__trigger ${productsActive ? 'is-active' : ''}`}
                    aria-expanded={megaOpen}
                    aria-controls={megaId}
                    onClick={onTriggerClick}
                  >
                    {l.label}
                    <ChevronDown size={16} strokeWidth={1.75} className="nav__chev" aria-hidden="true" />
                  </button>
                </li>
              ) : (
                <li key={l.to} className="nav__item">
                  <NavLink to={l.to} className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}>
                    {l.label}
                  </NavLink>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="nav__actions">
          <a className="nav__phone" href={primaryPhone.href}>
            <Phone size={15} strokeWidth={1.75} aria-hidden="true" />
            <span className="num">{primaryPhone.display}</span>
          </a>
          <Button to="/contact#enquiry" size="sm" className="nav__cta">
            Enquiry
          </Button>
          <button
            type="button"
            className="nav__burger"
            aria-expanded={mobileOpen}
            aria-controls={sheetId}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span className="nav__burger-lines" aria-hidden="true"><span /><span /></span>
          </button>
        </div>
      </div>

      {/* ── Products mega menu (desktop) ── */}
      <div
        id={megaId}
        className="mega"
        hidden={!megaOpen}
        onPointerEnter={openMega}
        onPointerLeave={scheduleClose}
      >
        <div className="container mega__inner">
          <div className="mega__intro">
            <p className="meta">Product portfolio</p>
            <p className="mega__title">Six categories of genuine business technology.</p>
            <Link to="/products" className="mega__all">
              View all products <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>
          <ul className="mega__grid">
            {categories.map((cat, i) => (
              <li key={cat.slug}>
                <Link to={`/products/${cat.slug}`} className="mega__link">
                  <MegaVisual cat={cat} />
                  <span className="mega__num num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="mega__name">{cat.name}</span>
                  <span className="mega__sum">{cat.summary}</span>
                  <ArrowUpRight className="mega__go" size={18} strokeWidth={1.5} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ── Mobile sheet ── */}
      <div id={sheetId} className="sheet" hidden={!mobileOpen}>
        <nav aria-label="Mobile" className="sheet__nav">
          <ul>
            {links.map((l, i) =>
              l.mega ? (
                <li key={l.to} className="sheet__item" style={{ '--i': i }}>
                  <button
                    type="button"
                    className="sheet__link"
                    aria-expanded={mobileProducts}
                    onClick={() => setMobileProducts((v) => !v)}
                  >
                    <span className="sheet__n num">{String(i + 1).padStart(2, '0')}</span>
                    {l.label}
                    <ChevronDown size={22} strokeWidth={1.5} className="sheet__chev" aria-hidden="true" />
                  </button>
                  <ul className="sheet__sub" hidden={!mobileProducts}>
                    <li>
                      <Link to="/products" className="sheet__sublink sheet__sublink--all">All products</Link>
                    </li>
                    {categories.map((cat) => (
                      <li key={cat.slug}>
                        <Link to={`/products/${cat.slug}`} className="sheet__sublink">{cat.name}</Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={l.to} className="sheet__item" style={{ '--i': i }}>
                  <NavLink to={l.to} className="sheet__link">
                    <span className="sheet__n num">{String(i + 1).padStart(2, '0')}</span>
                    {l.label}
                  </NavLink>
                </li>
              ),
            )}
          </ul>
        </nav>
        <div className="sheet__foot">
          <Button to="/contact#enquiry" size="lg" className="sheet__cta">Start an enquiry</Button>
          <a href={primaryPhone.href} className="sheet__phone">
            <Phone size={16} strokeWidth={1.75} aria-hidden="true" /> {primaryPhone.display}
          </a>
        </div>
      </div>
    </header>
  )
}
