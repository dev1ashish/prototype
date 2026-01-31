import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import RiskAssessment from './sections/RiskAssessment'
import TrustedBy from './sections/TrustedBy'
import ShadowAICrisis from './sections/ShadowAICrisis'
import HowItWorks from './sections/HowItWorks'
import AutomatedDiscovery from './sections/AutomatedDiscovery'
import ThreePillars from './sections/ThreePillars'
import GentleFeedback from './sections/GentleFeedback'
import Testimonial from './sections/Testimonial'
import SampleReport from './sections/SampleReport'
import SecurityCompliance from './sections/SecurityCompliance'
import CTA from './sections/CTA'
import Footer from './sections/Footer'

import './App.css'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    // Initialize Lenis smooth scroll
    lenisRef.current = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    })

    lenisRef.current.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
      lenisRef.current?.raf(time * 1000)
    })

    gsap.ticker.lagSmoothing(0)

    return () => {
      lenisRef.current?.destroy()
    }
  }, [])

  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Hero />
        <RiskAssessment />
        <TrustedBy />
        <ShadowAICrisis />
        <HowItWorks />
        <AutomatedDiscovery />
        <ThreePillars />
        <GentleFeedback />
        <Testimonial />
        <SampleReport />
        <SecurityCompliance />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}

export default App
