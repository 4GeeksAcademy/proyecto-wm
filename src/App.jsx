import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import WhyChooseUs from './components/WhyChooseUs'
import Services from './components/Services'
import AnimatedGallery from './components/AnimatedGallery'
import About from './components/About'
import Reviews from './components/Reviews'
import Contact from './components/Contact'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'
import FloatingWhatsAppButton from './components/FloatingWhatsAppButton'

function App() {
  return (
    <div className="relative overflow-x-clip">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),transparent)] opacity-40" />
      <Navbar />
      <main className="section-flow">
        <Hero />
        <TrustBar />
        <WhyChooseUs />
        <Services />
        <AnimatedGallery />
        <About />
        <Reviews />
        <Contact />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  )
}

export default App
