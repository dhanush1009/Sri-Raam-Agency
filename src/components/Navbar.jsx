import { useState, useEffect } from 'react'
import { Menu, X, Phone, Mail } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { BRAND, NAV_LINKS } from '../data/siteData'
import BrandLogo from './BrandLogo'

export default function Navbar({ activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const handleNavClick = (e, id) => {
    e.preventDefault()
    setMobileOpen(false)
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-[#172B4D]/8'
          : 'bg-[#F8F5EF]/95 backdrop-blur-sm border-b border-[#172B4D]/5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-3">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            className="group shrink-0 focus:outline-none rounded-xl focus-visible:ring-2 focus-visible:ring-[#F28C28]"
            aria-label="SRI RAAM AGENCY Home"
          >
            <BrandLogo
              variant="light"
              size="md"
              className="transition-transform duration-300 group-hover:scale-[1.01]"
            />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-0.5 xl:gap-1.5"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className={`relative px-2.5 xl:px-3.5 py-2 text-[13.5px] xl:text-sm font-medium rounded-lg whitespace-nowrap transition-colors duration-200 ${
                    isActive
                      ? 'text-[#172B4D] font-semibold'
                      : 'text-[#172B4D]/75 hover:text-[#172B4D] hover:bg-[#172B4D]/5'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute inset-x-2.5 xl:inset-x-3.5 bottom-0.5 h-0.5 rounded-full bg-[#F28C28]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              )
            })}
          </nav>

          {/* Contact Us CTA & Mobile Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-[#F28C28] px-4 xl:px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#DF7B17] hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F28C28]"
            >
              <Phone className="h-4 w-4" />
              <span>Contact Us</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex lg:hidden items-center justify-center rounded-xl border border-[#172B4D]/15 bg-white p-2.5 text-[#172B4D] transition-colors hover:bg-[#F1F3F5] focus:outline-none"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 top-20 z-40 bg-[#172B4D]/35 backdrop-blur-xs lg:hidden"
            />
            <motion.nav
              aria-label="Mobile Navigation"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="fixed inset-x-0 top-20 z-50 border-b border-[#172B4D]/10 bg-white px-4 pb-6 pt-3 shadow-xl lg:hidden max-h-[calc(100vh-5rem)] overflow-y-auto"
            >
              <div className="flex flex-col space-y-1">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id
                  return (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      onClick={(e) => handleNavClick(e, link.id)}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-[#F8F5EF] text-[#172B4D] font-semibold border-l-4 border-[#F28C28]'
                          : 'text-[#172B4D]/80 hover:bg-[#F1F3F5] hover:text-[#172B4D]'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-[#F28C28]" />
                      )}
                    </a>
                  )
                })}
              </div>

              <div className="mt-5 border-t border-[#172B4D]/10 pt-4 flex flex-col gap-3">
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, 'contact')}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F28C28] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#DF7B17]"
                >
                  <Phone className="h-4 w-4" />
                  <span>Contact Us</span>
                </a>
                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-[#172B4D]/75 pt-1">
                  {BRAND.phones.map((p) => (
                    <a
                      key={p.display}
                      href={p.href}
                      className="inline-flex items-center gap-1 font-medium hover:text-[#F28C28] transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#F28C28]" />
                      <span>{p.display}</span>
                    </a>
                  ))}
                  <a
                    href={BRAND.emailHref}
                    className="inline-flex items-center gap-1 font-medium hover:text-[#F28C28] transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#F28C28]" />
                    <span>{BRAND.email}</span>
                  </a>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
