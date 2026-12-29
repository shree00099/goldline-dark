import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { enquiryHref } from '../../lib/links'
import './Plate.css'

/**
 * A product line presented as a specimen plate: the original catalogue photograph on a
 * light ground (the photos were shot on white), with the line's details on the dark card below.
 * Images are shown at no more than their native size.
 */
export default function Plate({ product, figure }) {
  const img = product.images[0]
  return (
    <article className="plate">
      <div className={`plate__stage ${img ? '' : 'plate__stage--empty'}`}>
        {img ? (
          <img
            src={img.src}
            alt={`${product.name}, from the original Goldline catalogue`}
            width={img.width}
            height={img.height}
            loading="lazy"
            decoding="async"
            style={{ '--w': `${img.width}px`, '--h': `${img.height}px` }}
          />
        ) : (
          <span className="plate__type" aria-hidden="true">{product.brand}</span>
        )}
        {figure && <span className="plate__fig num">{figure}</span>}
      </div>
      <div className="plate__body">
        <p className="plate__brand meta">{product.brand}</p>
        <h3 className="plate__name">{product.name}</h3>
        <p className="plate__desc">{product.description}</p>
        <Link to={enquiryHref(product.name)} className="plate__cta" aria-label={`Enquire about ${product.name}`}>
          Enquire <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
