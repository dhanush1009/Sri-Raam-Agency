import { ArrowRight, CheckCircle2, PhoneCall } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Hero() {
  const scrollToSection = (e, id) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="home"
      className="relative overflow-hidden paper-surface pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F28C28]/30 bg-white px-4 py-1.5 shadow-xs">
              <span className="h-2 w-2 rounded-full bg-[#F28C28]" />
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#172B4D]">
                TRUSTED SINCE 1982
              </span>
            </div>

            <h1 className="font-[Poppins] text-3xl sm:text-4xl lg:text-5xl xl:text-[3.25rem] font-bold tracking-tight text-[#172B4D] leading-[1.15]">
              Everything You Need, All in One{' '}
              <span className="text-[#F28C28]">Stationery Destination</span>.
            </h1>

            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#172B4D]/80">
              Your trusted partner for school, office and business stationery
              supplies. Quality products, competitive pricing and reliable
              service – all under one roof.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#products"
                onClick={(e) => scrollToSection(e, 'products')}
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#172B4D] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-md transition-all duration-200 hover:bg-[#223B66] hover:-translate-y-0.5 hover:shadow-lg"
              >
                <span>Explore Our Products</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                onClick={(e) => scrollToSection(e, 'contact')}
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#172B4D]/15 bg-white px-6 py-3.5 text-sm sm:text-base font-semibold text-[#172B4D] transition-all duration-200 hover:border-[#F28C28] hover:text-[#F28C28] hover:-translate-y-0.5"
              >
                <PhoneCall className="h-4 w-4" />
                <span>Contact Us</span>
              </a>
            </div>

            <div className="pt-3 flex items-center gap-2.5 text-sm font-medium text-[#172B4D]/75">
              <CheckCircle2 className="h-5 w-5 text-[#F28C28] shrink-0" />
              <span>Serving Customers Since 1982</span>
            </div>
          </motion.div>

          {/* Right Image Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl bg-white p-3 sm:p-4 shadow-xl border border-[#172B4D]/8">
              <div className="overflow-hidden rounded-2xl bg-[#F1F3F5] aspect-[4/3]">
                <img
                  src="/images/hero-stationery.jpg"
                  alt="Assortment of notebooks, pens, pencils, office files, paper products, and desk supplies at SRI RAAM AGENCY"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-103"
                />
              </div>

              {/* Subtle grounded badge on image */}
              <div className="mt-3 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-8 rounded-2xl bg-[#172B4D] px-5 py-3.5 text-white shadow-lg border border-white/10 flex items-center gap-4">
                <div className="flex flex-col">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#F28C28]">
                    Wholesale &amp; Retail
                  </span>
                  <span className="font-[Poppins] text-sm sm:text-base font-bold">
                    Complete Stationery Supply
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
