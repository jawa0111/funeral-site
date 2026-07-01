import Reveal from './Reveal'
import { Flower2, ScrollText, Church, Car, Flame, Gem, HandHeart, Feather } from 'lucide-react'

const services = [
  { icon: Flower2, title: 'Floral Tributes', text: 'Hand-arranged wreaths and casket flowers, chosen to reflect a life well lived.', img: 'photo-1553605379-9221b132f0ac' },
  { icon: ScrollText, title: 'Documentation', text: 'Certificates, permits and paperwork handled quietly on your behalf.', img: 'photo-1450101499163-c8848c66ca85' },
  { icon: Church, title: 'Private Chapel', text: 'An intimate, candle-lit space for viewings, prayer and gathering.', img: 'photo-1438032005730-c779502df39b' },
  { icon: Car, title: 'Ceremonial Fleet', text: 'Classic hearses and family cars for a dignified, unhurried procession.', img: 'photo-1595204538982-59dc87ae8d0f' },
  { icon: Flame, title: 'Cremation Care', text: 'Respectful cremation with keepsake urns and memorial options.', img: 'photo-1605638889684-361c05f10896' },
  { icon: Gem, title: 'Memorial Keepsakes', text: 'Engraved ornaments and jewelry to hold a memory close.', img: 'photo-1614226114656-998786bf0955' },
  { icon: HandHeart, title: 'Grief Support', text: 'Ongoing counseling and support circles for the weeks that follow.', img: 'photo-1647102460267-09593bca8daf' },
  { icon: Feather, title: 'Pre-Planning', text: 'Thoughtful arrangements made in advance, easing tomorrow’s burden.', img: 'photo-1484619817839-dfc3452be01f' },
]

export default function Services() {
  return (
    <section id="services" className="section services">
      <div className="container">
        <div className="services-head">
          <div>
            <Reveal><span className="eyebrow">What We Offer</span></Reveal>
            <Reveal delay={0.05} as="h2" className="section-title">
              Every detail, <em>tenderly</em> cared for
            </Reveal>
          </div>
          <Reveal delay={0.12}>
            <p className="services-intro">
              A complete range of services, each shaped around your family’s wishes,
              faith and traditions — nothing more than you need, nothing left undone.
            </p>
          </Reveal>
        </div>

        <div className="services-grid">
          {services.map(({ title, text, img }, i) => (
            <Reveal key={title} delay={(i % 4) * 0.08} className="service-card">
              <div className="service-media">
                <img
                  src={`https://images.unsplash.com/${img}?auto=format&fit=crop&w=600&q=80`}
                  alt={title}
                  loading="lazy"
                  onError={(e) => { e.currentTarget.style.display = 'none' }}
                />
              </div>
              <div className="service-body">
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
              <span className="service-line" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
