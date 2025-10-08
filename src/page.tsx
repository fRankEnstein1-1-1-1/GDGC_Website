import ColoredCircles from '@/components/ColoredCircles'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import AboutUs from '@/components/AboutUs'
import WhatWeDo from '@/components/WhatWeDo'
import SkillUps from '@/components/SkillUps'
import Events from '@/components/Events'
import CoreTeam from '@/components/CoreTeam'
import ContactUs from '@/components/ContactUs'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 bg-opacity-30 dark:bg-opacity-10 backdrop-blur-sm">
      <ColoredCircles />
      <Navbar />
      <Hero />
      <AboutUs />
      <WhatWeDo />
      <SkillUps />
      <Events />
      <CoreTeam />
      <ContactUs />
      <Footer />
    </main>
  )
}

