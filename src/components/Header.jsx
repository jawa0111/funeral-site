import { useEffect, useState } from 'react'
import { Menu, X, Phone } from 'lucide-react'

const links = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Services', '#services'],
  ['Prices', '#prices'],
  ['Tributes', '#tributes'],
  ['Journal', '#journal'],
  ['Contact', '#contact'],
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a href="#home" className="brand">
          <span className="brand-mark">E</span>
          <span className="brand-text">
            Evermore<small>Funeral Home</small>
          </span>
        </a>

        <nav className={`nav ${open ? 'open' : ''}`}>
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="header-cta">
          <Phone size={15} />
          <span>+1 (305) 555-0142</span>
        </a>

        <button className="burger" onClick={() => setOpen((v) => !v)} aria-label="Menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  )
}
