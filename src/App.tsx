import { AudioProvider } from '@/contexts/AudioContext'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Couple from '@/components/Couple'
import Details from '@/components/Details'
import Countdown from '@/components/Countdown'
import Gallery from '@/components/Gallery'
import Blessings from '@/components/Blessings'
import RSVP from '@/components/RSVP'
import Footer from '@/components/Footer'
import AudioToggle from '@/components/ui/AudioToggle'

function App() {
  return (
    <AudioProvider>
      <Navbar />
      <main>
        <Hero />
        <Couple />
        <Details />
        <Countdown />
        <Gallery />
        <Blessings />
        <RSVP />
        <Footer />
      </main>
      <AudioToggle />
    </AudioProvider>
  )
}

export default App
