import Seo from '../../components/Seo/Seo'
import PageHero from '../../components/PageHero/PageHero'
import Label from '../../components/Label/Label'
import Reveal from '../../components/Reveal/Reveal'
import ClosingCTA from '../../components/ClosingCTA/ClosingCTA'
import { company } from '../../config/company'
import { authorisedBrands } from '../../data/brands'
import { categories } from '../../data/categories'
import './About.css'

// The product range exactly as the company described it on its previous website.
const range = [
  'Laptops', 'Printers', 'Toner cartridges', 'Ink cartridges', 'Storage media', 'Hard disks', 'Pen drives',
  'Smartphones', 'Laptop bags', 'Laptop accessories', 'Desktop accessories', 'Copier paper', 'Specialty paper',
  'Microsoft Windows & OS licences',
]

const values = [
  { t: 'Honest', d: 'Straight answers on products, availability and pricing, including when the answer is “not yet”.' },
  { t: 'Fair', d: 'Dealings that work for both sides, because the relationships we value most are the ones that last.' },
  { t: 'Transparent', d: 'Clear terms with our customers, employees, vendors and principals. No surprises.' },
]

const milestones = [
  { k: String(company.founded), t: 'Founded in Mumbai', d: 'Goldline is established in Mumbai as a supplier of IT products to businesses.' },
  { k: `${company.experienceLabel} yrs`, t: 'One standard throughout', d: 'Technology changes many times over. The rule doesn’t: original products, supplied honestly.' },
  { k: 'Today', t: 'An established distributor', d: `${company.offices} offices, ${company.warehouses} warehouses and authorised distribution for ${authorisedBrands.length} manufacturers.` },
]

export default function About() {
  return (
    <>
      <Seo
        title="About Us"
        path="/about"
        description={`Established in Mumbai in ${company.founded}, Goldline I Tech Solutions is a B2B distributor of genuine IT products with ${company.offices} offices and ${company.warehouses} warehouses.`}
      />
      <PageHero
        crumbs={[{ label: 'About' }]}
        label="About Goldline"
        title={['Built on experience.', 'Driven by trust.']}
        lede="For over three decades, Goldline has helped businesses source the technology they depend on: genuine products, supplied by people who know them."
        aside={
          <dl className="ab-ledger">
            <div><dt className="meta">Established</dt><dd className="num">{company.founded}</dd></div>
            <div><dt className="meta">Offices</dt><dd className="num">0{company.offices}</dd></div>
            <div><dt className="meta">Warehouses</dt><dd className="num">0{company.warehouses}</dd></div>
          </dl>
        }
      />

      {/* ── Story ── */}
      <section className="section ab-story" aria-labelledby="story-title">
        <div className="container ab-story__grid">
          <Reveal className="ab-story__year" aria-hidden="true">
            <span className="num">{company.founded}</span>
          </Reveal>
          <Reveal className="ab-story__copy" delay={100}>
            <Label n="01">Our story</Label>
            <h2 id="story-title">Three decades in a fast-moving industry.</h2>
            <p className="lede">
              Goldline was established in {company.city} in {company.founded}. Technology has changed beyond recognition
              since then. What our customers need from a supplier hasn’t: products they can trust, delivered when they
              need them, by a team that stands behind them.
            </p>
            <p className="muted">
              That steadiness is what has kept Goldline in business for over thirty years, and it is what we continue
              to build on as the products we distribute keep evolving.
            </p>
          </Reveal>
        </div>

        <div className="container">
          <ol className="ab-line">
            {milestones.map((m, i) => (
              <Reveal as="li" key={m.t} delay={i * 110} className="ab-line__item">
                <span className="ab-line__k num">{m.k}</span>
                <span className="ab-line__dot" aria-hidden="true" />
                <h3>{m.t}</h3>
                <p>{m.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Mission & values ── */}
      <section className="section section--2 ab-mission" aria-labelledby="mission-title">
        <div className="container">
          <Label n="02">Mission &amp; values</Label>
          <h2 id="mission-title" className="visually-hidden">Our mission</h2>
          <Reveal as="blockquote" className="ab-mission__quote">
            <p>
              We at Goldline shall earn our clients’ respect and loyalty by providing the highest quality and value,
              helping them achieve their business and personal objectives with <em>best-in-class IT products and solutions.</em>
            </p>
          </Reveal>
          <ul className="ab-values">
            {values.map((v, i) => (
              <Reveal as="li" key={v.t} delay={i * 90}>
                <span className="num accent">{String(i + 1).padStart(2, '0')}</span>
                <h3>{v.t}</h3>
                <p>{v.d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Capabilities ── */}
      <section className="section ab-cap" aria-labelledby="cap-title">
        <div className="container ab-cap__grid">
          <Reveal className="ab-cap__copy">
            <Label n="03">Distribution capabilities</Label>
            <h2 id="cap-title">Stock on hand, ready to move.</h2>
            <p className="lede">
              A distributor is only as good as its availability. Goldline operates from {company.offices} offices and
              keeps ready stock across {company.warehouses} warehouses, so orders can be fulfilled promptly rather than
              sourced after the fact.
            </p>
            <dl className="ab-cap__facts">
              <div><dt className="meta">Offices</dt><dd className="num">0{company.offices}</dd></div>
              <div><dt className="meta">Warehouses</dt><dd className="num">0{company.warehouses}</dd></div>
              <div><dt className="meta">Categories</dt><dd className="num">0{categories.length}</dd></div>
            </dl>
          </Reveal>
          <Reveal as="figure" className="ab-cap__stage" delay={120}>
            <img className="ab-cap__mfp" src="/images/crops/samsung-mfp.webp" width="304" height="282" alt="Samsung laser multifunction printer" loading="lazy" decoding="async" />
            <img className="ab-cap__ta" src="/images/crops/canon-toner.webp" width="468" height="187" alt="Boxed original Canon toner cartridges" loading="lazy" decoding="async" />
            <img className="ab-cap__tb" src="/images/crops/samsung-toner.webp" width="316" height="232" alt="Boxed original Samsung toner cartridges" loading="lazy" decoding="async" />
            <figcaption className="meta">Original hardware and supplies, held as ready stock</figcaption>
          </Reveal>
        </div>

        <div className="container">
          <Reveal className="ab-range">
            <p className="meta ab-range__head">Our quality-assured range</p>
            <ul>
              {range.map((r, i) => (
                <li key={r}><span className="num">{String(i + 1).padStart(2, '0')}</span>{r}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ── Genuine commitment ── */}
      <section className="ab-genuine" aria-labelledby="genuine-title">
        <div className="container ab-genuine__grid">
          <Reveal>
            <Label n="04" tone="on-green">Genuine products commitment</Label>
            <h2 id="genuine-title" className="ab-genuine__title">Originals only. It has always been that way.</h2>
          </Reveal>
          <Reveal className="ab-genuine__copy" delay={100}>
            <p>
              We have never supplied compatibles, refilled cartridges or refurbished hardware. Every product carries
              quality assurance from Goldline and from the original manufacturer: two layers of accountability for
              every order.
            </p>
            <ul className="ab-genuine__no" aria-label="Products we do not supply">
              <li>No compatibles</li>
              <li>No refills</li>
              <li>No refurbished stock</li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ── Relationships ── */}
      <section className="section ab-rel" aria-labelledby="rel-title">
        <div className="container ab-rel__grid">
          <Reveal>
            <Label n="05">Customer relationships</Label>
            <h2 id="rel-title">We measure success in repeat orders.</h2>
          </Reveal>
          <Reveal className="ab-rel__copy" delay={100}>
            <p className="lede">
              Most of what we do happens long after the first order: the second order, the tenth, the call when a
              requirement changes at short notice.
            </p>
            <p className="muted">
              We earn that continuity the only way it can be earned: by supplying genuine products, being
              straightforward about availability and lead times, and treating every client’s requirement as seriously
              as our own business.
            </p>
          </Reveal>
        </div>
      </section>

      <ClosingCTA title={['Let’s discuss what', 'your business needs.']} text="Tell us what you’re sourcing and our team will come back to you with availability and next steps." />
    </>
  )
}
