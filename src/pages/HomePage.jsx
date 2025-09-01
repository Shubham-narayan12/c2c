import React from 'react'
import HeroSection from '../components/HeroSection'
import TopColleges from '../components/TopColleges'
import ServicesSection from '../components/ServicesSection'
import TestimonialsSection from '../components/TestimonialsSection'
import StatsSection from '../components/StatsSection'

const HomePage = () => {
  return (
    <div>
      <HeroSection />
      <StatsSection />
      <TopColleges />
      <ServicesSection />
      <TestimonialsSection />
    </div>
  )
}

export default HomePage