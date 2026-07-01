import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Reveal from './Reveal'

const stats = [
  ['50+', 'Years of service'],
  ['12k', 'Families guided'],
  ['24/7', 'Always available'],
]

export default function About() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <section id="about" className="section about" ref={ref}>
      <div className="container about-grid">
        <div className="about-media">
          <motion.div className="about-img about-img-1" style={{ y: imgY }} />
          <Reveal className="about-img about-img-2" delay={0.15} />
          <Reveal className="about-badge" delay={0.3}>
            <span className="about-badge-num">1974</span>
            <span>Family owned<br />&amp; trusted</span>
          </Reveal>
        </div>

        <div className="about-copy">
          <Reveal><span className="eyebrow">Who We Are</span></Reveal>
          <Reveal delay={0.05} as="h2" className="section-title">
            Compassion meets <em>quiet guidance</em>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="lead">
              For three generations, Evermore has walked beside families through their
              most tender moments. We believe a farewell should feel personal, unhurried
              and true to the life it honors.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <p>
              From the first phone call to the final gathering, our advisors handle the
              paperwork, the arrangements and the small details — so your only task is to
              remember, and to be together.
            </p>
          </Reveal>

          <div className="about-stats">
            {stats.map(([n, l], i) => (
              <Reveal key={l} delay={0.25 + i * 0.08} className="about-stat">
                <span className="about-stat-num">{n}</span>
                <span className="about-stat-label">{l}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
