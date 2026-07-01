import { Facebook, Instagram, Twitter } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a href="#home" className="brand">
            <span className="brand-mark">E</span>
            <span className="brand-text">Evermore<small>Funeral Home</small></span>
          </a>
          <p>
            Guiding families through farewells with dignity, warmth and unwavering
            care since 1974.
          </p>
          <div className="footer-social">
            <a href="#" aria-label="Facebook"><Facebook size={17} /></a>
            <a href="#" aria-label="Instagram"><Instagram size={17} /></a>
            <a href="#" aria-label="Twitter"><Twitter size={17} /></a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Explore</h4>
          <a href="#about">About us</a>
          <a href="#services">Services</a>
          <a href="#prices">Prices</a>
          <a href="#tributes">Tributes</a>
        </div>

        <div className="footer-col">
          <h4>Services</h4>
          <a href="#services">Cremation</a>
          <a href="#services">Burial</a>
          <a href="#services">Grief support</a>
          <a href="#services">Pre-planning</a>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <a href="#contact">1420 Ocean Drive</a>
          <a href="#contact">Miami, FL 33139</a>
          <a href="#contact">+1 (305) 555-0142</a>
          <a href="#contact">care@evermore.com</a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© 2026 Evermore Funeral Home. All rights reserved.</span>
        <span>Made with care · Privacy · Terms</span>
      </div>
    </footer>
  )
}
