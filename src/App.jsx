import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import NavBar from'./components/NavBar'
import HeroSection from './components/HeroSection'
import FeatureSection from './components/FeatureSection'
import FeatureSection2 from './components/FeatureSection2'

function App() {
    return (
        <>
          <NavBar />
          <HeroSection />
          <FeatureSection />
          <FeatureSection2 />
        </>
  )
}

export default App
