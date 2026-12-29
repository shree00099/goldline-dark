import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Seo from '../../components/Seo/Seo'
import Button from '../../components/Button/Button'
import Label from '../../components/Label/Label'
import Reveal from '../../components/Reveal/Reveal'
import CategoryGrid from '../../components/CategoryGrid/CategoryGrid'
import BrandWall from '../../components/BrandWall/BrandWall'
import ClosingCTA from '../../components/ClosingCTA/ClosingCTA'
import { company } from '../../config/company'
import { authorisedBrands } from '../../data/brands'
import './Home.css'

/* ── A. Hero ─────────────────────────────────────────────── */
function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__cols" aria-hidden="true"><span /><span /><span /><span /></div>
      <div className="container hero__inner">
        <div className="hero__copy">
          <Label className="hero__eyebrow">Mumbai, India · Established {company.founded}</Label>
          <h1 id="hero-title" className="hero__title" aria-label="Powering business. Connecting technology.">
            <span className="hero__line"><span>Powering</span></span>
            <span className="hero__line"><span>business.</span></span>
            <span className="hero__line hero__line--indent"><span>Connecting</span></span>
            <span className="hero__line hero__line--indent"><span className="accent">technology.</span></span>
          </h1>
          <div className="hero__sub">
            <p className="hero__lede">
              Delivering genuine technology products and dependable distribution solutions to businesses for over three decades.
            </p>
            <div className="hero__ctas">
              <Button to="/products" size="lg">Explore products</Button>
              <Button to="/contact#enquiry" variant="outline" size="lg" arrow={false}>Talk to our team</Button>
            </div>
          </div>
        </div>

        <figure className="hero__stage">
          <img
            className="hero__img"
            src="/images/crops/laptops.webp"
            width="899"
            height="356"
            alt="Two silver business laptops from the Goldline product range"
            fetchPriority="high"
            decoding="async"
          />
          <figcaption className="hero__cap">
            <span className="num">Fig. 01</span>
            <span>Computers &amp; laptops</span>
          </figcaption>
        </figure>

      </div>

      <div className="hero__strip">
        <div className="container hero__strip-inner">
          <p className="meta">Authorised distribution</p>
          <ul aria-label="Authorised brands">
            {authorisedBrands.map((b) => <li key={b.slug}>{b.name}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ── B. Numbers ──────────────────────────────────────────── */
const figures = [
  { value: String(company.founded), label: 'Established in Mumbai' },
  { value: company.experienceLabel.replace('+', ''), suffix: '+', label: 'Years of experience' },
  { value: String(company.offices).padStart(2, '0'), label: 'Offices' },
  { value: String(company.warehouses).padStart(2, '0'), label: 'Warehouses' },
]

function Numbers() {
  return (
    <section className="numbers" aria-label="Goldline in numbers">
      <div className="container">
        <dl className="numbers__row">
          {figures.map((f, i) => (
            <Reveal key={f.label} className="numbers__cell" delay={i * 80}>
              <dt className="meta"><span className="accent num">{String(i + 1).padStart(2, '0')}</span>{f.label}</dt>
              <dd className="numbers__value num">
                {f.value.startsWith('0') ? <><span className="numbers__dim">0</span>{f.value.slice(1)}</> : f.value}
                {f.suffix && <span className="accent">{f.suffix}</span>}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}

/* ── C. About ────────────────────────────────────────────── */
function About() {
  return (
    <section className="section habout" aria-labelledby="habout-title">
      <div className="container habout__grid">
        <Reveal className="habout__copy">
          <Label n="01">About Goldline</Label>
          <h2 id="habout-title" className="habout__title">
            <span>Three decades.</span>{' '}
            <span>One standard.</span>{' '}
            <span className="accent">Genuine technology.</span>
          </h2>
          <div className="habout__text">
            <p className="lede">
              Since {company.founded}, Goldline has supplied businesses with the technology they depend on: computing,
              printing, storage, mobile devices and the consumables that keep them running.
            </p>
            <p>
              We are a distributor, not a retailer. Products are sourced as original stock through established
              manufacturer channels and held across {company.warehouses} warehouses, so orders can move from enquiry to
              delivery without the uncertainty of the grey market.
            </p>
          </div>
          <Button to="/about" variant="outline">About Goldline</Button>
        </Reveal>

        <Reveal as="figure" className="habout__panel" delay={120}>
          <div className="habout__panel-head meta">
            <span className="num">Fig. 02</span>
            <span>Printing solutions</span>
          </div>
          <div className="habout__panel-stage reveal-img">
            <img src="/images/crops/hp-officejet.webp" width="382" height="266" alt="HP OfficeJet multifunction printer" loading="lazy" decoding="async" />
          </div>
          <figcaption className="habout__panel-foot">
            <span className="meta">Original stock</span>
            <span>Supplied through manufacturer channels, with Goldline’s quality assurance behind every order.</span>
          </figcaption>
        </Reveal>
      </div>
    </section>
  )
}

/* ── D. Portfolio ────────────────────────────────────────── */
function Portfolio() {
  return (
    <section className="section section--2 hport" aria-labelledby="hport-title">
      <div className="container">
        <div className="hport__head">
          <Reveal>
            <Label n="02">Product portfolio</Label>
            <h2 id="hport-title" className="hport__title">Technology that keeps business moving.</h2>
          </Reveal>
          <Reveal className="hport__aside" delay={100}>
            <p className="muted">
              Six categories, one rule: original products from the manufacturers that make them. Browse a category,
              then ask us about current models and availability.
            </p>
            <Link to="/products" className="hport__all">
              View all products <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
        <CategoryGrid />
      </div>
    </section>
  )
}

/* ── E. The Goldline Standard ────────────────────────────── */
const standard = [
  { t: 'Genuine products', d: 'Original hardware and supplies only. Never compatibles, refills or refurbished stock.' },
  { t: 'Quality commitment', d: 'Every product is backed by Goldline’s own quality assurance as well as the manufacturer’s.' },
  { t: 'Transparent practices', d: 'Honest, fair dealings with customers, employees, vendors and principals.' },
]

function Standard() {
  return (
    <section className="standard" aria-labelledby="standard-title">
      <div className="container">
        <div className="standard__grid">
          <Reveal className="standard__copy">
            <Label n="03" tone="on-green">The Goldline standard</Label>
            <h2 id="standard-title" className="standard__title">
              <span>Original</span>{' '}
              <span>is the only</span>{' '}
              <span>standard.</span>
            </h2>
            <p className="standard__lede">
              Every business deserves technology it can trust. Our commitment to genuine products is at the heart of
              everything we do.
            </p>
          </Reveal>
          <Reveal as="figure" className="standard__figure" delay={120}>
            <img src="/images/crops/hp-toner-range.webp" width="486" height="276" alt="Boxed original HP LaserJet toner cartridges" loading="lazy" decoding="async" />
            <figcaption className="meta">Original HP LaserJet toner · Fig. 03</figcaption>
          </Reveal>
        </div>
        <ol className="standard__list">
          {standard.map((s, i) => (
            <Reveal as="li" key={s.t} delay={i * 90}>
              <span className="num standard__n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ── F. Brands ───────────────────────────────────────────── */
function Brands() {
  return (
    <section className="section hbrands" aria-labelledby="hbrands-title">
      <div className="container">
        <div className="hbrands__head">
          <Reveal>
            <Label n="04">Brand relationships</Label>
            <h2 id="hbrands-title" className="hbrands__title">Connected to the brands that move business forward.</h2>
          </Reveal>
          <Reveal delay={100} className="hbrands__aside">
            <p className="muted">
              Goldline is an authorised distributor for seven leading manufacturers, and supplies a wider portfolio of
              trusted brands under the same originals-only rule.
            </p>
            <Link to="/brands" className="hport__all">
              All brands <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
        <Reveal><BrandWall /></Reveal>
      </div>
    </section>
  )
}

/* ── G. Why Goldline ─────────────────────────────────────── */
const reasons = [
  { t: 'Experience', d: `Over three decades in IT distribution, supplying businesses from ${company.city} since ${company.founded}.` },
  { t: 'Authenticity', d: 'A commitment to original, genuine products, sourced through established manufacturer channels.' },
  { t: 'Infrastructure', d: `${company.offices} offices and ${company.warehouses} warehouses, so many orders are fulfilled from ready stock.` },
  { t: 'Relationships', d: 'Dependable, transparent business relationships, measured in repeat orders rather than one-off sales.' },
]

function Why() {
  return (
    <section className="section section--2 hwhy" aria-labelledby="hwhy-title">
      <div className="container hwhy__grid">
        <div className="hwhy__head">
          <Label n="05">Why Goldline</Label>
          <h2 id="hwhy-title" className="hwhy__title">Why businesses choose Goldline.</h2>
          <Button to="/why-goldline" variant="outline">Why Goldline</Button>
        </div>
        <ol className="hwhy__list">
          {reasons.map((r, i) => (
            <Reveal as="li" key={r.t} className="hwhy__item" delay={i * 60}>
              <span className="hwhy__n num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="hwhy__t">{r.t}</h3>
              <p className="hwhy__d">{r.d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

function OrganizationJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: company.legalName,
    url: company.siteUrl,
    logo: `${company.siteUrl}/images/brand/goldline-logo-original.png`,
    foundingDate: String(company.founded),
    email: company.enquiryEmail,
    telephone: '+91-22-4213-1000',
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${company.address.lines[0]}, ${company.address.lines[1]}`,
      addressLocality: company.address.locality,
      addressRegion: company.address.region,
      postalCode: company.address.postalCode,
      addressCountry: company.address.country,
    },
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}

export default function Home() {
  return (
    <>
      <Seo
        path="/"
        description={`Goldline I Tech Solutions is a Mumbai-based B2B distributor of genuine IT products since ${company.founded}: computers, printers, storage, mobile devices and original consumables from HP, Samsung, Canon, Brother, Seagate and more.`}
      />
      <OrganizationJsonLd />
      <Hero />
      <Numbers />
      <About />
      <Portfolio />
      <Standard />
      <Brands />
      <Why />
      <ClosingCTA />
    </>
  )
}
