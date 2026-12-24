import './App.css'
import NavBar from'./components/NavBar'
import HeroSection from './components/HeroSection'
import FeatureSection from './components/FeatureSection'
import FeatureSection2 from './components/FeatureSection2'
import NewFeatures from './components/NewFeatures'
import CoreFeatures from './components/CoreFeatures'
import JoinSection from './components/JoinSection'
import TestimonialSection from './components/TestimonialSection'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
    return (
        <div className='overflow-x-hidden'>
          <NavBar />
          <HeroSection />
          <FeatureSection />
          <FeatureSection2 />
          <NewFeatures />
          <CoreFeatures />
          <JoinSection />
          <TestimonialSection />
          <CTA />
          <Footer />
        </div>
  )
}

export default App
