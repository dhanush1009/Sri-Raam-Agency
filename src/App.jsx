import { useState, useEffect } from 'react'
import { NAV_LINKS } from './data/siteData'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustStats from './components/TrustStats'
import About from './components/About'
import ProductCategories from './components/ProductCategories'
import OwnNotebooks from './components/OwnNotebooks'
import WhyChooseUs from './components/WhyChooseUs'
import Customers from './components/Customers'
import Team from './components/Team'
import Contact from './components/Contact'
import GoogleMap from './components/GoogleMap'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import BackToTop from './components/BackToTop'

export default function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [selectedCategory, setSelectedCategory] = useState('')

  useEffect(() => {
    const sectionIds = [...NAV_LINKS.map((link) => link.id), 'contact']
    const observers = []

    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }

    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: '-35% 0px -55% 0px',
      threshold: 0,
    })

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) {
        observer.observe(el)
        observers.push(el)
      }
    })

    return () => {
      observers.forEach((el) => observer.unobserve(el))
      observer.disconnect()
    }
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5EF] text-[#172B4D]">
      <Navbar activeSection={activeSection} />
      <main className="flex-1">
        <Hero />
        <TrustStats />
        <About />
        <ProductCategories onSelectCategory={setSelectedCategory} />
        <OwnNotebooks />
        <WhyChooseUs />
        <Customers />
        <Team />
        <Contact selectedCategory={selectedCategory} />
        <GoogleMap />
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </div>
  )
}
