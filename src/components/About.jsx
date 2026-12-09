import { Award, Check } from 'lucide-react'
import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24 bg-[#F8F5EF]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Store/Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl bg-white p-3 sm:p-4 shadow-lg border border-[#172B4D]/8">
              <div className="overflow-hidden rounded-2xl aspect-[16/10] bg-[#F1F3F5]">
                <img
                  src="/images/store-hero-bg.jpg"
                  alt="SRI RAAM AGENCY store interior with reception counter and stationery aisles"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Since 1982 visual badge */}
              <div className="absolute -top-4 -right-2 sm:top-6 sm:-right-6 rounded-2xl bg-[#F28C28] px-5 py-3.5 text-white shadow-lg flex items-center gap-3">
                <Award className="h-6 w-6 shrink-0" />
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-white/90 leading-none">
                    Established
                  </div>
                  <div className="font-[Poppins] text-lg font-bold leading-tight">
                    Since 1982
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Company Introduction */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 space-y-5"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-[#F28C28]">
              Your Trusted Stationery Partner Since 1982
            </span>

            <h2 className="font-[Poppins] text-3xl sm:text-4xl font-bold tracking-tight text-[#172B4D] leading-tight">
              About Sri Raam Agency
            </h2>

            <div className="space-y-4 text-base leading-relaxed text-[#172B4D]/80">
              <p>
                Welcome to <strong className="font-semibold text-[#172B4D]">SRI RAAM AGENCY</strong>, your trusted
                wholesale and retail destination for a wide range of stationery
                and essential supplies.
              </p>
              <p>
                We offer all varieties of school stationery, company stationery,
                office stationery, paper products and notebooks to meet the
                diverse needs of our customers.
              </p>
              <p>
                With a focus on quality, competitive pricing and reliable
                service, we are committed to providing the best wholesale and
                retail supply experience.
              </p>
            </div>

            <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                'Wholesale & Retail Supply',
                'Quality Stationery Brands',
                'Competitive Pricing',
                'Reliable Service Since 1982',
              ].map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-2.5 rounded-xl bg-white px-4 py-3 border border-[#172B4D]/8 shadow-2xs"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F28C28]/15 text-[#F28C28]">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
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
