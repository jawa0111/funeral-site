import Reveal from './Reveal'
import { Check } from 'lucide-react'

const plans = [
  {
    name: 'Simple Farewell',
    price: '1,280',
    features: ['Direct cremation', 'Basic urn included', 'Documentation handled', 'Online memorial page'],
  },
  {
    name: 'Traditional Farewell',
    price: '1,940',
    featured: true,
    features: ['Chapel viewing', 'Ceremonial hearse', 'Floral tribute', 'Order of service cards', 'Grief support access'],
  },
  {
    name: 'Nature’s Embrace',
    price: '2,700',
    features: ['Woodland green burial', 'Biodegradable casket', 'Memorial tree planting', 'Family procession', 'Keepsake ornament'],
  },
]

export default function Pricing() {
  return (
    <section id="prices" className="section pricing">
      <div className="container">
        <div className="pricing-head">
          <Reveal><span className="eyebrow">Farewell Packages</span></Reveal>
          <Reveal delay={0.05} as="h2" className="section-title center">
            Transparent, <em>honest</em> pricing
          </Reveal>
          <Reveal delay={0.1}>
            <p className="pricing-sub">
              Clear packages with no hidden costs. Every plan can be tailored to your
              family’s wishes and budget.
            </p>
          </Reveal>
        </div>

        <div className="pricing-grid">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.1} className={`price-card ${p.featured ? 'featured' : ''}`}>
              {p.featured && <span className="price-tag">Most chosen</span>}
              <h3>{p.name}</h3>
              <div className="price-amount">
                <span className="cur">$</span>{p.price}
              </div>
              <span className="price-note">starting from</span>
              <ul>
                {p.features.map((f) => (
                  <li key={f}><Check size={15} /> {f}</li>
                ))}
              </ul>
              <a href="#contact" className={`btn ${p.featured ? 'solid' : ''}`}>Choose plan</a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
