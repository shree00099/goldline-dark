import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { categories } from '../../data/categories'
import { productsByCategory } from '../../data/products'
import Reveal from '../Reveal/Reveal'
import './CategoryGrid.css'

/**
 * Asymmetric category showcase, designed for an off-white section.
 * Wide original cut-outs get wide cells; categories with catalogue photos show them
 * side by side at native size; the category without original imagery is a typographic band.
 */
const layout = ['feature', 'tall', 'third', 'third', 'third', 'band']

function Visual({ c }) {
  if (c.gallery) {
    return (
      <span className="cgrid__gallery">
        {c.gallery.map((g) => <img key={g.src} src={g.src} alt="" width={g.width} height={g.height} loading="lazy" decoding="async" />)}
      </span>
    )
  }
  if (c.visual) {
    return (
      <span className="cgrid__visual">
        <img src={c.visual.src} alt="" width={c.visual.width} height={c.visual.height} loading="lazy" decoding="async" style={{ '--w': `${c.visual.width}px` }} />
      </span>
    )
  }
  return <span className="cgrid__word" aria-hidden="true">Licences<span> / </span>Paper</span>
}

export default function CategoryGrid({ headingLevel = 3, showCount = false }) {
  const H = `h${headingLevel}`
  return (
    <ul className="cgrid">
      {categories.map((c, i) => (
        <Reveal as="li" key={c.slug} className={`cgrid__cell cgrid__cell--${layout[i]} reveal--inner`} delay={(i % 3) * 90}>
          <Link to={`/products/${c.slug}`} className="cgrid__link">
            <span className="cgrid__top">
              <span className="cgrid__n num">{String(i + 1).padStart(2, '0')}</span>
              <span className="cgrid__tag">{c.short}</span>
              {showCount && <span className="cgrid__count">{productsByCategory(c.slug).length} product lines</span>}
            </span>
            <Visual c={c} />
            <span className="cgrid__bottom">
              <span className="cgrid__copy">
                <H className="cgrid__name">{c.name}</H>
                <span className="cgrid__sum">{c.summary}</span>
              </span>
              <span className="cgrid__go" aria-hidden="true"><ArrowUpRight size={20} strokeWidth={1.5} /></span>
            </span>
          </Link>
        </Reveal>
      ))}
    </ul>
  )
}
