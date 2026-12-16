import { Award, CheckCircle2, Camera, Store } from 'lucide-react'
import { motion } from 'framer-motion'
import { BRAND } from '../data/siteData'

const ABOUT_HIGHLIGHTS = [
  'Established in Hosur since 1982',
  'Wholesale bulk & retail counter supply',
  'School, office & company stationery',
  'Customized corporate supply orders',
  'Wide ready-stock product availability',
  'Attentive guidance & reliable service',
]

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 bg-[#F8F5EF]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Actual Store Photograph or Clearly Identified Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl bg-white p-3 sm:p-4 shadow-md border border-[#172B4D]/8">
              {BRAND.shopPhoto ? (
                <div className="relative overflow-hidden rounded-2xl aspect-[16/10] bg-[#F1F3F5]">
                  <img
                    src={BRAND.shopPhoto}
                    alt={BRAND.shopPhotoAlt}
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                  />
                </div>
              ) : (
                <div
                  role="img"
                  aria-label="Placeholder for genuine Sri Raam Agency store photograph"
                  className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl aspect-[16/10] border-2 border-dashed border-[#172B4D]/20 bg-gradient-to-br from-[#F8F5EF] via-white to-[#EFE9DC]/60 px-6 py-8 text-center"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#172B4D]/8 text-[#172B4D]">
                    <Store className="h-7 w-7" strokeWidth={1.75} />
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#F28C28]/12 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#DF7B17]">
                    <Camera className="h-3.5 w-3.5" />
                    <span>Company Shop Photograph Placeholder</span>
                  </span>
                  <h3 className="mt-3 font-[Poppins] text-base sm:text-lg font-bold text-[#172B4D]">
                    Actual Sri Raam Agency Storefront / Interior Photo
                  </h3>
                  <p className="mt-1.5 max-w-md text-xs sm:text-sm leading-relaxed text-[#172B4D]/70">
                    Space reserved for an authentic photograph of the Hosur shop showing
                    stationery shelves, notebooks, school supplies, and office products.
                  </p>
                  <p className="mt-3 rounded-lg bg-[#172B4D]/5 px-3 py-1.5 font-mono text-[11px] text-[#172B4D]/65">
                    Update <span className="font-semibold">BRAND.shopPhoto</span> in{' '}
                    <span className="font-semibold">src/data/siteData.js</span>
                  </p>
                </div>
              )}

              {/* Compact, well-aligned Est. 1982 pill */}
              <div className="mt-3 flex items-center justify-between px-1">
                <span className="text-xs font-medium text-[#172B4D]/65">
                  Bagalur Circle, Bangalore Bye-Pass Road, Hosur
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#172B4D] px-2.5 py-1 text-[11px] font-semibold text-white">
                  <Award className="h-3.5 w-3.5 text-[#F28C28]" />
                  <span>Since 1982</span>
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: Company Introduction */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-5"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-[#F28C28]">
              Our Heritage &amp; Business
            </span>

            <h2 className="font-[Poppins] text-3xl sm:text-4xl font-bold tracking-tight text-[#172B4D] leading-tight">
              About Sri Raam Agency
            </h2>

            <div className="space-y-4 text-base leading-relaxed text-[#172B4D]/80">
              <p>
                Founded in <strong className="font-semibold text-[#172B4D]">1982</strong>,{' '}
                <strong className="font-semibold text-[#172B4D]">SRI RAAM AGENCY</strong> is a
                long-standing wholesale and retail stationery supplier in Hosur. Over
                more than four decades, we have grown alongside local schools,
                industrial offices, commercial establishments, and families.
              </p>
              <p>
                We maintain broad ready-stock availability across school stationery,
                everyday office essentials, paper products, writing instruments,
                notebooks, and customized company stationery requirements—so buyers
                can source single items or bulk cartons at one reliable counter.
              </p>
              <p>
                Our team focuses on consistent product quality, fair pricing, and
                helpful guidance to ensure every customer finds the right stationery
                for their academic, workplace, or business needs.
              </p>
            </div>

            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ABOUT_HIGHLIGHTS.map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-2.5 rounded-xl bg-white px-4 py-3 border border-[#172B4D]/8 shadow-2xs"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#F28C28]"
                    strokeWidth={2.2}
                  />
                  <span className="text-sm font-medium text-[#172B4D]">
                    {point}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
