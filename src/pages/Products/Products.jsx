import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Seo from '../../components/Seo/Seo'
import PageHero from '../../components/PageHero/PageHero'
import Label from '../../components/Label/Label'
import Reveal from '../../components/Reveal/Reveal'
import CategoryGrid from '../../components/CategoryGrid/CategoryGrid'
import ClosingCTA from '../../components/ClosingCTA/ClosingCTA'
import { categories } from '../../data/categories'
import { productsByCategory, products } from '../../data/products'
import { enquiryHref } from '../../lib/links'
import './Products.css'

export default function Products() {
  return (
    <>
      <Seo
        title="Products"
        path="/products"
        description="Browse Goldline’s B2B IT product portfolio: computers and laptops, printing solutions, storage, mobile devices, accessories and business technology from leading manufacturers."
      />
      <PageHero
        crumbs={[{ label: 'Products' }]}
        label="Product portfolio"
        title={['Genuine technology,', 'six ways.']}
        lede="Browse by category to see the product lines we supply. Models change quickly, so every order is confirmed against current availability when you enquire."
        aside={
          <dl className="pr-facts">
            <div><dt className="meta">Categories</dt><dd className="num">0{categories.length}</dd></div>
            <div><dt className="meta">Product lines</dt><dd className="num">{products.length}</dd></div>
          </dl>
        }
      />

      <section className="section section--paper pr-grid" aria-label="Product categories">
        <div className="container">
          <CategoryGrid headingLevel={2} showCount />
        </div>
      </section>

      <section className="section section--2 pr-index" aria-labelledby="index-title">
        <div className="container">
          <div className="pr-index__head">
            <Label>Catalogue index</Label>
            <h2 id="index-title">Every product line at a glance.</h2>
          </div>
          <ol className="pr-index__list">
            {categories.map((c, i) => {
              const lines = productsByCategory(c.slug)
              return (
                <Reveal as="li" key={c.slug} className="pr-index__row">
                  <span className="pr-index__n num">{String(i + 1).padStart(2, '0')}</span>
                  <div className="pr-index__cat">
                    <h3><Link to={`/products/${c.slug}`}>{c.name}</Link></h3>
                    <p className="meta">{c.brands.join(' · ')}</p>
                  </div>
                  <ul className="pr-index__lines">
                    {lines.map((p) => (
                      <li key={p.id}><Link to={enquiryHref(p.name)}>{p.name}</Link></li>
                    ))}
                  </ul>
                  <Link to={`/products/${c.slug}`} className="pr-index__go" aria-label={`View ${c.name}`}>
                    <ArrowRight size={20} strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                </Reveal>
              )
            })}
          </ol>
          <p className="pr-index__note">
            Photographs throughout the catalogue are from Goldline’s product archive and illustrate each product line.
            We do not publish prices online: tell us what you need and we will quote current models, quantities and lead times.
          </p>
        </div>
      </section>

      <ClosingCTA title={['Looking for a', 'specific product?']} text="Send us the make, model or a description of the requirement and we’ll confirm availability." />
    </>
  )
}
