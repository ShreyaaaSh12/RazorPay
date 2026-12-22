import './App.css'
import NavBar from'./components/NavBar'
import HeroSection from './components/HeroSection'
import FeatureSection from './components/FeatureSection'
import FeatureSection2 from './components/FeatureSection2'
import NewFeatures from './components/NewFeatures'
import CoreFeatures from './components/CoreFeatures'

function App() {
    return (
        <>
          <NavBar />
          <HeroSection />
          <FeatureSection />
          <FeatureSection2 />
          <NewFeatures />
          <CoreFeatures />
        </>
  )
}

export default App
