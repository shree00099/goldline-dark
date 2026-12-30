import { useEffect, useRef } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Seo from '../../components/Seo/Seo'
import PageHero from '../../components/PageHero/PageHero'
import Plate from '../../components/Plate/Plate'
import Button from '../../components/Button/Button'
import Reveal from '../../components/Reveal/Reveal'
import ClosingCTA from '../../components/ClosingCTA/ClosingCTA'
import NotFound from '../NotFound/NotFound'
import { categories, getCategory } from '../../data/categories'
import { productsByCategory } from '../../data/products'
import { enquiryHref } from '../../lib/links'
import './ProductCategory.css'

export default function ProductCategory() {
  const { slug } = useParams()
  const cat = getCategory(slug)
  const tabsRef = useRef(null)

  // On narrow screens the tab row scrolls sideways: bring the current category into view.
  useEffect(() => {
    const list = tabsRef.current
    const active = list?.querySelector('.is-active')
    if (!list || !active) return
    list.scrollLeft = active.offsetLeft - (list.clientWidth - active.offsetWidth) / 2
  }, [slug])

  if (!cat) return <NotFound />

  const index = categories.indexOf(cat)
  const n = String(index + 1).padStart(2, '0')
  const items = productsByCategory(cat.slug)
  const next = categories[(index + 1) % categories.length]

  return (
    <>
      <Seo title={cat.name} path={`/products/${cat.slug}`} description={`${cat.intro} Enquire with Goldline I Tech Solutions, Mumbai.`} />
      <PageHero
        crumbs={[{ label: 'Products', to: '/products' }, { label: cat.name }]}
        label={`Category ${n}`}
        n={n}
        title={cat.name}
        lede={cat.intro}
        visual={
          cat.gallery ? (
            <span className="phero__plate">
              {cat.gallery.map((g) => <img key={g.src} src={g.src} width={g.width} height={g.height} alt={g.alt} />)}
            </span>
          ) : (
            cat.visual && <img src={cat.visual.src} width={cat.visual.width} height={cat.visual.height} alt={cat.visual.alt} fetchPriority="high" />
          )
        }
        aside={
          <div className="pc-brands">
            <p className="meta">Brands</p>
            <p className="pc-brands__list">{cat.brands.join(' · ')}</p>
          </div>
        }
      />

      <nav className="pc-tabs" aria-label="Product categories">
        <div className="container">
          <ul ref={tabsRef}>
            {categories.map((c, i) => (
              <li key={c.slug}>
                <Link to={`/products/${c.slug}`} className={c.slug === cat.slug ? 'is-active' : ''} aria-current={c.slug === cat.slug ? 'page' : undefined}>
                  <span className="num">{String(i + 1).padStart(2, '0')}</span>{c.short}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <section className="section pc-list" aria-labelledby="lines-title">
        <div className="container">
          <div className="pc-list__head">
            <h2 id="lines-title" className="pc-list__title">Product lines <span className="num accent">({items.length})</span></h2>
            <p className="pc-list__note">
              Images show each line as it appeared in our catalogue. Ask us for the current models and availability.
            </p>
          </div>
          <ul className="pc-grid">
            {items.map((p, i) => (
              <Reveal as="li" key={p.id} delay={(i % 4) * 70}>
                <Plate product={p} figure={`${n}.${i + 1}`} />
              </Reveal>
            ))}
          </ul>

          <Reveal className="pc-ask">
            <div>
              <h3>Need something that isn’t listed?</h3>
              <p className="muted">We supply more models than we show here. Tell us the make, model or requirement.</p>
            </div>
            <Button to={enquiryHref(cat.name)}>Enquire about {cat.short.toLowerCase()}</Button>
          </Reveal>
        </div>
      </section>

      <Link to={`/products/${next.slug}`} className="pc-next">
        <span className="container pc-next__inner">
          <span className="meta">Next category</span>
          <span className="pc-next__name">{next.name}</span>
          <ArrowRight className="pc-next__arrow" size={40} strokeWidth={1.25} aria-hidden="true" />
        </span>
      </Link>

      <ClosingCTA />
    </>
  )
}
