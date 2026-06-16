import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Services } from './components/Services'
import { Works } from './components/Works'
import { Testimonials } from './components/Testimonials'
import { Pricing } from './components/Pricing'
import { Blog } from './components/Blog'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div className="page-frame">
      <Navbar />
      <main className="page-shell">
        <Hero />
        <About />
        <Services />
        <Works />
        <Testimonials />
        <Pricing />
        <Blog />
        <Footer />
      </main>
    </div>
  )
}
