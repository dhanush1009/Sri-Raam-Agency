import { History, Layers, Store, Handshake, Users } from 'lucide-react'
import { motion } from 'framer-motion'

const FEATURES = [
  {
    title: 'Over Four Decades of Experience',
    description:
      'Operating in Hosur since 1982, bringing long-standing market knowledge and steady product sourcing.',
    icon: History,
  },
  {
    title: 'Extensive Product Collection',
    description:
      'A comprehensive assortment covering school supplies, office utilities, paper reams, notebooks, and company stationery.',
    icon: Layers,
  },
  {
    title: 'Wholesale & Retail Solutions',
    description:
      'Flexible ordering for bulk institutional procurement as well as everyday single-item counter purchases.',
    icon: Store,
  },
  {
    title: 'Reliable Customer Service',
    description:
      'Attentive counter assistance to help buyers choose the right formats, sizes, and quantities without guesswork.',
    icon: Handshake,
  },
  {
    title: 'Diverse Customer Base',
    description:
      'Experienced in fulfilling varied requirements for educational institutions, corporate offices, resellers, and households.',
    icon: Users,
  },
]

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="py-10 sm:py-12 lg:py-14 bg-white"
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
            Our Advantages
          </span>
          <h2 className="mt-2 font-[Poppins] text-3xl sm:text-4xl font-bold tracking-tight text-[#172B4D]">
            Why Choose Sri Raam Agency?
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#172B4D]/75">
            Practical stationery supply built around availability, variety, and
            personal service.
          </p>
        </motion.div>

        <div className="mt-8 flex flex-wrap justify-center gap-5">
          {FEATURES.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className="group w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.85rem)] rounded-2xl border border-[#172B4D]/10 bg-[#F8F5EF]/60 p-5 sm:p-6 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg hover:border-[#F28C28]/45"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#172B4D] text-[#F28C28] transition-all duration-300 group-hover:bg-[#F28C28] group-hover:text-white group-hover:scale-105">
                  <Icon className="h-6 w-6" strokeWidth={1.8} />
                </div>

                <h3 className="mt-5 font-[Poppins] text-[17px] xl:text-lg font-bold text-[#172B4D] leading-snug sm:min-h-[3rem] flex items-start">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#172B4D]/75">
                  {feature.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
