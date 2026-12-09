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
      className="relative overflow-hidden bg-black pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28"
    >
      {/* Full-bleed Store Background Image */}
      <img
        src="/images/about-store.jpg"
        alt="SRI RAAM AGENCY stationery showroom shelves with notebooks, office files, and supplies"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Black Opacity Scrim Behind Content */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/35 to-black/10"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-3xl space-y-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#F28C28]/45 bg-black/40 px-4 py-1.5 backdrop-blur-sm shadow-xs">
            <span className="h-2 w-2 rounded-full bg-[#F28C28]" />
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-white">
              TRUSTED SINCE 1982
            </span>
          </div>

          <h1 className="font-[Poppins] text-3xl sm:text-4xl lg:text-5xl xl:text-[3.4rem] font-bold tracking-tight !text-white leading-[1.15] drop-shadow-sm">
            Everything You Need, All in One{' '}
            <span className="text-[#F28C28]">Stationery Destination</span>.
          </h1>

          <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-white/90 drop-shadow-xs">
            Your trusted partner for school, office and business stationery
            supplies. Quality products, competitive pricing and reliable
            service – all under one roof.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#products"
              onClick={(e) => scrollToSection(e, 'products')}
              className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#F28C28] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-md transition-all duration-200 hover:bg-[#DF7B17] hover:-translate-y-0.5 hover:shadow-lg"
            >
              <span>Explore Our Products</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, 'contact')}
              className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white/40 bg-black/25 px-6 py-3.5 text-sm sm:text-base font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:bg-white hover:text-[#172B4D] hover:border-white hover:-translate-y-0.5"
            >
              <PhoneCall className="h-4 w-4" />
              <span>Contact Us</span>
            </a>
          </div>

          <div className="pt-3 flex items-center gap-2.5 text-sm font-medium text-white/90">
            <CheckCircle2 className="h-5 w-5 text-[#F28C28] shrink-0" />
            <span>Serving Customers Since 1982</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
