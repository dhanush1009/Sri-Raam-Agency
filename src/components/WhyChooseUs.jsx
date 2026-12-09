import { Award, Layers, Store, ShieldCheck } from 'lucide-react'
import { motion } from 'framer-motion'

const FEATURES = [
  {
    title: 'Trusted Experience',
    description: 'Serving customers since 1982.',
    icon: Award,
  },
  {
    title: 'Wide Product Range',
    description:
      'School, company, office stationery, paper products and notebooks.',
    icon: Layers,
  },
  {
    title: 'Wholesale & Retail',
    description:
      'Solutions for both bulk buyers and individual customers.',
    icon: Store,
  },
  {
    title: 'Quality & Reliable Service',
    description:
      'Focused on quality products, competitive pricing and dependable service.',
    icon: ShieldCheck,
  },
]

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      className="py-16 sm:py-20 lg:py-24 bg-[#F8F5EF]"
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
            Our Commitment
          </span>
          <h2 className="mt-2 font-[Poppins] text-3xl sm:text-4xl font-bold tracking-tight text-[#172B4D]">
            Why Customers Choose Sri Raam Agency
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group rounded-2xl border border-[#172B4D]/8 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg hover:border-[#F28C28]/40"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F8F5EF] text-[#172B4D] transition-all duration-300 group-hover:bg-[#F28C28] group-hover:text-white group-hover:scale-105">
                  <Icon className="h-6 w-6" strokeWidth={1.75} />
                </div>

                <h3 className="mt-5 font-[Poppins] text-lg font-bold text-[#172B4D]">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#172B4D]/75">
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
