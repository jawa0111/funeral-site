import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Reveal from './Reveal'

// Reuses the on-theme, known-good imagery: church, procession, lilies, candles, mourners.
const shots = [
  { img: 'photo-1595062584313-47018e0ee5cb', size: 'big', alt: 'Memorial candles' },
  { img: 'photo-1553605379-9221b132f0ac', size: '', alt: 'White lily tribute' },
  { img: 'photo-1644665088789-b5a3de58f278', size: '', alt: 'Mourners gathered together' },
  { img: 'photo-1614226114656-998786bf0955', size: '', alt: 'White flower tribute' },
  { img: 'photo-1595204538982-59dc87ae8d0f', size: '', alt: 'Flowers on ceremonial car' },
]

export default function Gallery() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  return (
    <section id="gallery" className="section gallery" ref={ref}>
      {/* Parallax quote band with mourners gathered at a memorial */}
      <div className="gallery-quote">
        <motion.div className="gallery-quote-bg" style={{ y }} />
        <div className="gallery-quote-overlay" />
        <Reveal className="container gallery-quote-inner">
          <span className="eyebrow">A Gathering of Love</span>
          <blockquote>
            “To live in hearts we leave behind is not to die.”
          </blockquote>
          <cite>— Thomas Campbell</cite>
        </Reveal>
      </div>

      <div className="container">
        <Reveal className="gallery-head">
          <span className="eyebrow">Moments Remembered</span>
          <h2 className="section-title">Farewells held with <em>warmth</em></h2>
        </Reveal>

        <div className="gallery-grid">
          {shots.map((s, i) => (
            <Reveal key={i} delay={(i % 3) * 0.08} className={`gallery-item ${s.size}`}>
              <img
                src={`https://images.unsplash.com/${s.img}?auto=format&fit=crop&w=900&q=80`}
                alt={s.alt}
                loading="lazy"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
