import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Pricing from './components/Pricing'
import Gallery from './components/Gallery'
import Tributes from './components/Tributes'
import Journal from './components/Journal'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Pricing />
        <Gallery />
        <Tributes />
        <Journal />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
