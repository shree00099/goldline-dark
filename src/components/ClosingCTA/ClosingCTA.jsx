import { Phone, Mail } from 'lucide-react'
import Button from '../Button/Button'
import Label from '../Label/Label'
import { company, primaryPhone } from '../../config/company'
import Reveal from '../Reveal/Reveal'
import './ClosingCTA.css'

/** The closing call to action used at the foot of every page. */
export default function ClosingCTA({
  title = ['Let’s get your business', 'the right technology.'],
  text = 'Have a product requirement or looking for a dependable IT distribution partner? Let’s talk.',
}) {
  const lines = Array.isArray(title) ? title : [title]
  return (
    <section className="close theme-green" aria-labelledby="close-title">
      <div className="container close__inner">
        <Reveal className="close__copy">
          <Label>Start a conversation</Label>
          <h2 id="close-title" className="close__title">
            {lines.map((l, i) => <span key={i}>{l}{i < lines.length - 1 ? ' ' : ''}</span>)}
          </h2>
        </Reveal>
        <Reveal className="close__side" delay={120}>
          <p className="close__text">{text}</p>
          <Button to="/contact#enquiry" size="lg">Start an enquiry</Button>
          <ul className="close__lines">
            <li><Phone size={16} strokeWidth={1.75} aria-hidden="true" /><a href={primaryPhone.href} className="num">{primaryPhone.display}</a></li>
            <li><Mail size={16} strokeWidth={1.75} aria-hidden="true" /><a href={`mailto:${company.enquiryEmail}`}>{company.enquiryEmail}</a></li>
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
