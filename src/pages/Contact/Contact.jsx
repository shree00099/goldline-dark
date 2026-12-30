import { useState } from 'react'
import { MapPin, ExternalLink } from 'lucide-react'
import Seo from '../../components/Seo/Seo'
import PageHero from '../../components/PageHero/PageHero'
import Label from '../../components/Label/Label'
import { company, publicEmails } from '../../config/company'
import EnquiryForm from './EnquiryForm'
import './Contact.css'

const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.address.mapsQuery)}`
const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(company.address.mapsQuery)}&output=embed`

/** The map loads only when asked, which keeps the page fast and avoids third-party cookies by default. */
function MapPanel() {
  const [show, setShow] = useState(false)
  return (
    <div className="cmap">
      {show ? (
        <iframe
          title={`Map showing ${company.legalName}, ${company.address.mapsQuery}`}
          src={mapsEmbed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="cmap__frame"
        />
      ) : (
        <div className="cmap__placeholder">
          <span className="cmap__pin" aria-hidden="true"><MapPin size={22} strokeWidth={1.5} /></span>
          <p className="cmap__place">Tardeo, Mumbai Central (West)</p>
          <div className="cmap__actions">
            <button type="button" className="btn btn--outline btn--sm" onClick={() => setShow(true)}>Show map</button>
            <a className="cmap__ext" href={mapsLink} target="_blank" rel="noopener noreferrer">
              Open in Google Maps <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
          <p className="cmap__note">Loading the map connects to Google.</p>
        </div>
      )}
    </div>
  )
}

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact"
        path="/contact"
        description={`Contact Goldline I Tech Solutions at ${company.address.lines.join(', ')}. Call ${company.phones[0].display} or send a product enquiry.`}
      />
      <PageHero
        crumbs={[{ label: 'Contact' }]}
        label="Contact"
        title={['Talk to', 'our team.']}
        lede="Speak to us directly, or send an enquiry and we’ll come back to you with availability and next steps."
      />

      <section className="contact theme-light" aria-label="Contact details and enquiry form">
        <div className="container contact__grid">
          <aside className="contact__info">
            <div className="cblock">
              <Label n="01">Office</Label>
              <address className="cblock__address">
                <strong>{company.legalName}</strong>
                {company.address.lines.map((l) => <span key={l}>{l}</span>)}
              </address>
            </div>
            <div className="cblock">
              <Label n="02">Phone</Label>
              <ul className="cblock__list">
                {company.phones.map((p) => (
                  <li key={p.id}><span className="meta">{p.label}</span><a href={p.href} className="cblock__big num">{p.display}</a></li>
                ))}
              </ul>
            </div>
            <div className="cblock">
              <Label n="03">Email</Label>
              <ul className="cblock__list">
                {publicEmails.map((e) => (
                  <li key={e.id}><span className="meta">{e.label}</span><a href={`mailto:${e.address}`} className="cblock__big">{e.address}</a></li>
                ))}
              </ul>
            </div>
            <div className="cblock cblock--facts">
              <Label n="04">Company</Label>
              <dl>
                <div><dt className="meta">Registered name</dt><dd>{company.legalName}</dd></div>
                <div><dt className="meta">Established</dt><dd className="num">{company.founded}, {company.city}</dd></div>
                <div><dt className="meta">Network</dt><dd>{company.offices} offices · {company.warehouses} warehouses</dd></div>
              </dl>
            </div>
            <MapPanel />
          </aside>

          <div className="contact__form" id="enquiry">
            <p className="meta accent">Enquiry form</p>
            <h2 className="contact__form-title">Start an enquiry.</h2>
            <p className="contact__form-intro">
              Share as much detail as you can: products, quantities, timelines. It helps us respond with something useful.
            </p>
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  )
}
