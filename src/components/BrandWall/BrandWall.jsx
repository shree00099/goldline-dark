import { authorisedBrands, portfolioBrands } from '../../data/brands'
import './BrandWall.css'

/**
 * Manufacturer logos on light tiles (most original logos carry dark or coloured artwork that
 * cannot be inverted without losing detail). Shown in greyscale, colour returns on hover.
 * Portfolio brands without an original logo file are set as text: no logo is redrawn.
 */
export default function BrandWall({ showPortfolio = true, compact = false }) {
  return (
    <div className={`bwall ${compact ? 'bwall--compact' : ''}`}>
      <div className="bwall__group">
        <p className="bwall__head meta"><span className="bwall__dot" aria-hidden="true" />Authorised distribution</p>
        <ul className="bwall__logos">
          {authorisedBrands.map((b) => (
            <li key={b.slug} className="bwall__tile">
              <img src={b.logo.src} alt={b.name} width={b.logo.width} height={b.logo.height} loading="lazy" decoding="async" />
            </li>
          ))}
        </ul>
      </div>
      {showPortfolio && (
        <div className="bwall__group">
          <p className="bwall__head meta">Also in our range</p>
          <ul className="bwall__words">
            {portfolioBrands.map((b) => <li key={b.slug}>{b.name}</li>)}
          </ul>
        </div>
      )}
    </div>
  )
}
