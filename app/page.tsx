import Navbar from './components/Navbar'
import HeroReels from './components/HeroReels'
import FeaturedShowreel from './components/FeaturedShowreel'
import ReelGrid from './components/ReelGrid'
import Services from './components/Services'
import AboutEditor from './components/AboutEditor'
import ContactCTA from './components/ContactCTA'

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroReels />
      <FeaturedShowreel />
      <ReelGrid />
      <Services />
      <AboutEditor />
      <ContactCTA />
    </main>
  )
}
