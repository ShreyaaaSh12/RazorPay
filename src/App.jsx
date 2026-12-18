import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import NavBar from'./components/NavBar'
import HeroSection from './components/HeroSection'
import FeatureSection from './components/FeatureSection'

function App() {
    return (
        <>
          <NavBar />
          <HeroSection />
          <FeatureSection />
        </>
  )
}

export default App
