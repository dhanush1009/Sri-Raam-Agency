import { Boxes, Building2, GraduationCap, ShoppingBag } from 'lucide-react'
import { motion } from 'framer-motion'
import { CUSTOMER_SEGMENTS } from '../data/siteData'

const SEGMENT_ICONS = {
  GraduationCap,
  Building2,
  ShoppingBag,
  Boxes,
}

export default function Customers() {
  return (
    <section
      id="customers"
      className="py-10 sm:py-12 lg:py-14 bg-[#F8F5EF] border-y border-[#172B4D]/8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F28C28]">
            Who We Serve
          </span>
          <h2 className="mt-2 font-[Poppins] text-3xl sm:text-4xl font-bold tracking-tight text-[#172B4D]">
            Serving Diverse Customers
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#172B4D]/75">
            From individual students to institutions and corporate buyers, we tailor
            our supply to every customer group.
          </p>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CUSTOMER_SEGMENTS.map((segment, idx) => {
            const Icon = SEGMENT_ICONS[segment.iconName] || Building2
            return (
              <motion.article
                key={segment.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#172B4D]/10 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:border-[#F28C28]/40"
              >
                {/* Consistent 16:10 Image Visual */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F1F3F5]">
                  <img
                    src={segment.image}
                    alt={segment.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-106"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#172B4D]/45 via-transparent to-transparent"
                  />
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#172B4D] shadow-xs backdrop-blur-xs">
                    <Icon className="h-3.5 w-3.5 text-[#F28C28]" />
                    <span>{segment.badge}</span>
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-[Poppins] text-lg font-bold text-[#172B4D] leading-snug sm:min-h-[3.25rem]">
                    {segment.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#172B4D]/75">
                    {segment.description}
                  </p>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
