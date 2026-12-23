import { ArrowRight, PackageCheck, PhoneCall } from 'lucide-react'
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
      {/* Home Hero Store Interior Backdrop */}
      <img
        src="/images/home-hero.jpg"
        alt="Stationery shop interior with shelves of notebooks, pens, school supplies, and wooden counter at Sri Raam Agency"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Light Black Opacity Scrim for Text Legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/30 to-black/10"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="max-w-3xl space-y-5"
        >
          {/* Compact, refined Since 1982 heritage pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#F28C28]/45 bg-black/40 px-3 py-1 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F28C28]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/95">
              Est. 1982 &bull; Hosur
            </span>
          </div>

          <h1 className="font-[Poppins] text-3xl sm:text-4xl lg:text-5xl xl:text-[3.35rem] font-bold tracking-tight !text-white leading-[1.15] drop-shadow-sm">
            Complete Wholesale &amp; Retail{' '}
            <span className="text-[#F28C28]">Stationery Supply</span>.
          </h1>

          <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-white/95 drop-shadow-xs">
            Supplying schools, corporate offices, businesses, and everyday shoppers
            with notebooks, paper products, writing instruments, and customized
            company stationery under one roof.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href="#products"
              onClick={(e) => scrollToSection(e, 'products')}
              className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#F28C28] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-md transition-all duration-200 hover:bg-[#DF7B17] hover:-translate-y-0.5 hover:shadow-lg"
            >
              <span>Explore Product Range</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, 'contact')}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 bg-black/25 px-6 py-3.5 text-sm sm:text-base font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:bg-white hover:text-[#172B4D] hover:border-white hover:-translate-y-0.5"
            >
              <PhoneCall className="h-4 w-4" />
              <span>Request a Quote</span>
            </a>
          </div>

          <div className="pt-2 flex items-center gap-2.5 text-sm font-medium text-white/85">
            <PackageCheck className="h-4 w-4 text-[#F28C28] shrink-0" />
            <span>Bulk Wholesale Cartons &amp; Individual Retail Orders Welcome</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
