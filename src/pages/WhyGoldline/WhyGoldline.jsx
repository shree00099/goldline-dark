import { Link } from 'react-router-dom'
import Seo from '../../components/Seo/Seo'
import PageHero from '../../components/PageHero/PageHero'
import Reveal from '../../components/Reveal/Reveal'
import ClosingCTA from '../../components/ClosingCTA/ClosingCTA'
import { company } from '../../config/company'
import { authorisedBrands, portfolioBrands } from '../../data/brands'
import './WhyGoldline.css'

const chapters = [
  {
    id: 'experience',
    label: 'Experience',
    title: 'More than three decades in distribution.',
    body: [
      `Goldline has been supplying businesses with IT products since ${company.founded}. In that time the products have changed many times over.`,
      'The fundamentals of good distribution haven’t: knowing the range, holding the right stock, and understanding what a business actually needs before recommending what to buy.',
    ],
    figure: { value: company.experienceLabel, label: `Years supplying business technology from ${company.city}` },
  },
  {
    id: 'genuine',
    label: 'Genuine products',
    title: 'Original products, without exception.',
    body: [
      'We have never supplied compatibles, refilled cartridges or refurbished hardware, and we never will.',
      'Original products are built and tested to work with the equipment they were designed for, and they keep your manufacturer warranty intact. Manufacturer warranties typically exclude supplies that have been refilled or remanufactured.',
    ],
    image: { src: '/images/crops/canon-toner.webp', width: 468, height: 187, alt: 'Boxed original Canon toner cartridges' },
  },
  {
    id: 'infrastructure',
    label: 'Infrastructure',
    title: 'Infrastructure built for availability.',
    body: [
      `Goldline operates from ${company.offices} offices and keeps ready stock across ${company.warehouses} warehouses.`,
      'Holding inventory ourselves means many orders can be fulfilled from stock rather than sourced after the order is placed: shorter waits and fewer surprises.',
    ],
    stats: [
      { value: `0${company.offices}`, label: 'Offices' },
      { value: `0${company.warehouses}`, label: 'Warehouses' },
    ],
  },
  {
    id: 'distribution',
    label: 'Distribution',
    title: 'Established manufacturer relationships.',
    body: [
      `Goldline is an authorised distributor for seven of the industry’s leading manufacturers. Authorised distribution means products come through the manufacturer’s own channel, with the manufacturer’s quality assurance behind them.`,
      'Alongside these, we supply a wider portfolio of trusted brands under the same originals-only rule.',
    ],
    brands: true,
  },
  {
    id: 'quality',
    label: 'Quality',
    title: 'Quality assured, twice over.',
    body: [
      'Every product we supply carries quality assurance from Goldline and from the original manufacturer.',
      'Because we supply only original stock through established channels, you get two layers of accountability: ours as your supplier, and the manufacturer’s through its own warranty and support.',
    ],
    figure: { value: '2×', label: 'Layers of accountability on every order' },
  },
  {
    id: 'relationships',
    label: 'Business relationships',
    title: 'Transparent, dependable, long-term.',
    body: [
      'Honest, fair and transparent dealings with our customers, employees, vendors and principals. That principle has guided Goldline since the start.',
      'In practice it means clear quotations, candid advice about availability, and direct contact with a team that knows the products and knows your account.',
    ],
  },
]

export default function WhyGoldline() {
  return (
    <>
      <Seo
        title="Why Goldline"
        path="/why-goldline"
        description="Why businesses choose Goldline as their IT distribution partner: three decades of experience, original products only, authorised manufacturer relationships and ready stock."
      />
      <PageHero
        crumbs={[{ label: 'Why Goldline' }]}
        label="Why Goldline"
        title={['Why businesses', 'choose Goldline.']}
        lede="Choosing a technology supplier is a decision you live with for years. These are the reasons our clients have relied on us since 1993."
      >
        <nav className="why-index" aria-label="On this page">
          <ol>
            {chapters.map((c, i) => (
              <li key={c.id}><a href={`#${c.id}`}><span className="num">{String(i + 1).padStart(2, '0')}</span>{c.label}</a></li>
            ))}
          </ol>
        </nav>
      </PageHero>

      <div className="why-chapters">
        {chapters.map((c, i) => (
          <section key={c.id} id={c.id} className={`why-ch ${i % 2 ? 'theme-light' : ''}`} aria-labelledby={`${c.id}-title`}>
            <div className="container why-ch__grid">
              <Reveal className="why-ch__num" aria-hidden="true">
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
              </Reveal>
              <Reveal className="why-ch__main" delay={80}>
                <p className="meta why-ch__label">{c.label}</p>
                <h2 id={`${c.id}-title`} className="why-ch__title">{c.title}</h2>
                <div className="why-ch__body">
                  {c.body.map((p, k) => <p key={k} className={k === 0 ? 'lede' : 'muted'}>{p}</p>)}
                </div>
                {c.brands && <p className="why-ch__more"><Link to="/brands" className="tlink">See all the brands we supply</Link></p>}
              </Reveal>
              <Reveal className="why-ch__aside" delay={160}>
                {c.figure && (
                  <div className="why-fig">
                    <span className="why-fig__v num">{c.figure.value}</span>
                    <span className="why-fig__l meta">{c.figure.label}</span>
                  </div>
                )}
                {c.stats && (
                  <dl className="why-stats">
                    {c.stats.map((s) => <div key={s.label}><dd className="num">{s.value}</dd><dt className="meta">{s.label}</dt></div>)}
                  </dl>
                )}
                {c.image && (
                  <figure className="why-img">
                    <img src={c.image.src} width={c.image.width} height={c.image.height} alt={c.image.alt} loading="lazy" decoding="async" />
                  </figure>
                )}
                {c.brands && (
                  <ul className="why-logos">
                    {authorisedBrands.map((b) => (
                      <li key={b.slug}><img src={b.logo.src} alt={b.name} width={b.logo.width} height={b.logo.height} loading="lazy" decoding="async" /></li>
                    ))}
                    <li className="why-logos__more"><Link to="/brands">+{portfolioBrands.length} more in our range</Link></li>
                  </ul>
                )}
              </Reveal>
            </div>
          </section>
        ))}
      </div>

      <ClosingCTA />
    </>
  )
}
