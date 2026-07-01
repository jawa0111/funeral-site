import { useState } from 'react'
import Reveal from './Reveal'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

const info = [
  { icon: MapPin, label: 'Visit us', value: '1420 Ocean Drive, Miami, FL 33139' },
  { icon: Phone, label: 'Call anytime', value: '+1 (305) 555-0142' },
  { icon: Mail, label: 'Email', value: 'care@evermore.com' },
  { icon: Clock, label: 'Available', value: '24 hours · 7 days a week' },
]

export default function Contact() {
  const [sent, setSent] = useState(false)

  return (
    <section id="contact" className="section contact">
      <div className="container contact-grid">
        <div className="contact-info">
          <Reveal><span className="eyebrow">Here For You</span></Reveal>
          <Reveal delay={0.05} as="h2" className="section-title">
            We’re here, <em>whenever</em> you need us
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lead">
              Reach out at any hour. A compassionate advisor will answer, listen, and
              guide you through the next gentle step.
            </p>
          </Reveal>

          <div className="contact-details">
            {info.map(({ icon: Icon, label, value }, i) => (
              <Reveal key={label} delay={0.18 + i * 0.07} className="contact-item">
                <span className="contact-icon"><Icon size={18} /></span>
                <div>
                  <span className="contact-label">{label}</span>
                  <span className="contact-value">{value}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.15} className="contact-form-wrap">
          <form
            className="contact-form"
            onSubmit={(e) => {
              e.preventDefault()
              setSent(true)
            }}
          >
            <h3>Request assistance</h3>
            <div className="field-row">
              <input type="text" placeholder="Full name" required />
              <input type="tel" placeholder="Phone" required />
            </div>
            <input type="email" placeholder="Email address" required />
            <select defaultValue="">
              <option value="" disabled>Type of service</option>
              <option>Immediate need</option>
              <option>Pre-planning</option>
              <option>Cremation</option>
              <option>Grief support</option>
            </select>
            <textarea rows="4" placeholder="How can we help?" />
            <button type="submit" className="btn solid">
              {sent ? 'Thank you — we’ll call you shortly' : 'Send request'}
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
