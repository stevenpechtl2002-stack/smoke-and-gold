import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Atmosphere from './components/Atmosphere'
import Menu from './components/Menu'
import About from './components/About'
import Events from './components/Events'
import Reviews from './components/Reviews'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'

export default function App() {
  return (
    <div className="relative bg-[#080808]">
      <CustomCursor />
      <Navbar />
      <Hero />
      <Atmosphere />
      <Menu />
      <About />
      <Events />
      <Reviews />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  )
}
