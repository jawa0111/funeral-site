import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ChevronDown } from 'lucide-react'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  // Parallax: background drifts slower than the page, text lifts and fades.
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '28%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-40%'])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const words = ['A', 'gentle', 'farewell,', 'held', 'with', 'grace.']

  return (
    <section id="home" className="hero" ref={ref}>
      <motion.div
        className="hero-bg"
        style={{ y: bgY }}
      />
      <div className="hero-overlay" />

      <motion.div className="container hero-content" style={{ y: textY, opacity: fade }}>
        <motion.span
          className="eyebrow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          Compassionate Care Since 1974
        </motion.span>

        <h1 className="hero-title">
          {words.map((w, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: '110%' }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.35 + i * 0.11, ease: [0.2, 0.8, 0.2, 1] }}
            >
              {w === 'farewell,' || w === 'grace.' ? <em>{w}</em> : w}&nbsp;
            </motion.span>
          ))}
        </h1>

        <motion.p
          className="hero-sub"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.05 }}
        >
          Funeral, cremation and memorial services delivered with dignity — so you
          can grieve while we carry every detail.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.25 }}
        >
          <a href="#services" className="btn solid">Our Services</a>
          <a href="#contact" className="btn">Plan a Farewell</a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        className="hero-scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
        >
          <ChevronDown size={18} />
        </motion.span>
      </motion.a>
    </section>
  )
}
