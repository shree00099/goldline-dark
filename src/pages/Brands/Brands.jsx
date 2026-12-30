import { Link } from 'react-router-dom'
import Seo from '../../components/Seo/Seo'
import PageHero from '../../components/PageHero/PageHero'
import Label from '../../components/Label/Label'
import Reveal from '../../components/Reveal/Reveal'
import ClosingCTA from '../../components/ClosingCTA/ClosingCTA'
import { authorisedBrands, portfolioBrands } from '../../data/brands'
import { getCategory } from '../../data/categories'
import { enquiryHref } from '../../lib/links'
import './Brands.css'

function CategoryLinks({ slugs }) {
  if (!slugs.length) return <span className="br-cats" />
  return (
    <ul className="br-cats">
      {slugs.map((s) => {
        const c = getCategory(s)
        return c ? <li key={s}><Link to={`/products/${s}`}>{c.short}</Link></li> : null
      })}
    </ul>
  )
}

export default function Brands() {
  return (
    <>
      <Seo
        title="Brands"
        path="/brands"
        description="Goldline is an authorised distributor for HP, Samsung, Brother, Xerox, Canon, Microsoft and Seagate, and supplies Dell, Lenovo, Apple, Epson, Ricoh, Targus, SanDisk and Sony."
      />
      <PageHero
        crumbs={[{ label: 'Brands' }]}
        label="Manufacturer portfolio"
        title={['The brands', 'behind the range.']}
        lede="Goldline works with the manufacturers that business technology is built on. Some through authorised distribution, others as part of our wider range, all under the same originals-only rule."
        aside={
          <dl className="pr-facts br-facts">
            <div><dt className="meta">Authorised</dt><dd className="num">0{authorisedBrands.length}</dd></div>
            <div><dt className="meta">In range</dt><dd className="num">0{portfolioBrands.length}</dd></div>
          </dl>
        }
      />

      <section className="section theme-white br-auth" aria-labelledby="auth-title">
        <div className="container">
          <div className="br-head">
            <Label n="01">Authorised distribution</Label>
            <h2 id="auth-title">Authorised distributor for seven manufacturers.</h2>
            <p className="muted">
              Products from these manufacturers come through their own distribution channels, with the manufacturer’s
              quality assurance behind them.
            </p>
          </div>
          <ul className="br-rows">
            {authorisedBrands.map((b, i) => (
              <Reveal as="li" key={b.slug} className="br-row" delay={(i % 3) * 60}>
                <span className="br-row__n num">{String(i + 1).padStart(2, '0')}</span>
                <span className="br-row__logo">
                  <img src={b.logo.src} alt={`${b.name} logo`} width={b.logo.width} height={b.logo.height} loading="lazy" decoding="async" />
                </span>
                <div className="br-row__copy">
                  <h3>{b.name}</h3>
                  <p>{b.covers}</p>
                </div>
                <CategoryLinks slugs={b.categories} />
                <Link to={enquiryHref(`${b.name} products`)} className="br-row__ask">Enquire</Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section theme-dark br-port" aria-labelledby="port-title">
        <div className="container">
          <div className="br-head">
            <Label n="02">Also in our range</Label>
            <h2 id="port-title">A wider portfolio of trusted brands.</h2>
            <p className="muted">
              These brands featured in Goldline’s product catalogue. We supply them under the same originals-only rule.
            </p>
          </div>
          <ul className="br-cards">
            {portfolioBrands.map((b, i) => (
              <Reveal as="li" key={b.slug} className="br-card reveal--inner" delay={(i % 4) * 60}>
                <h3 className="br-card__name">{b.name}</h3>
                <p className="br-card__covers">{b.covers}</p>
                <CategoryLinks slugs={b.categories} />
              </Reveal>
            ))}
          </ul>
          <p className="br-legal">
            All product names, logos and brands are property of their respective owners and are used for identification purposes only.
          </p>
        </div>
      </section>

      <ClosingCTA title={['Need a particular', 'brand or model?']} text="Tell us what you’re looking for and we’ll confirm availability across our manufacturer portfolio." />
    </>
  )
}
