import { UserRound } from 'lucide-react'
import { motion } from 'framer-motion'

const TEAM_PLACEHOLDERS = [
  {
    slot: 'Team Profile 01',
    label: 'Team Member',
    note: 'Profile details to be updated',
  },
  {
    slot: 'Team Profile 02',
    label: 'Team Member',
    note: 'Profile details to be updated',
  },
  {
    slot: 'Team Profile 03',
    label: 'Team Member',
    note: 'Profile details to be updated',
  },
]

export default function Team() {
  return (
    <section id="team" className="py-16 sm:py-20 lg:py-24 bg-[#F8F5EF]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F28C28]">
            Our People
          </span>
          <h2 className="mt-2 font-[Poppins] text-3xl sm:text-4xl font-bold tracking-tight text-[#172B4D]">
            Meet Our Team
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#172B4D]/75">
            Dedicated to Providing Quality Products and Reliable Service.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM_PLACEHOLDERS.map((item, idx) => (
            <motion.div
              key={item.slot}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group flex flex-col items-center rounded-2xl border border-[#172B4D]/10 bg-white p-8 text-center shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex h-28 w-28 items-center justify-center rounded-full border-2 border-dashed border-[#172B4D]/20 bg-[#F8F5EF] text-[#172B4D]/45 transition-colors duration-300 group-hover:border-[#F28C28]/50 group-hover:text-[#F28C28]">
                <UserRound className="h-12 w-12" strokeWidth={1.5} />
              </div>

              <span className="mt-5 inline-flex items-center rounded-full bg-[#F1F3F5] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#172B4D]/70">
                {item.slot}
              </span>

              <h3 className="mt-3 font-[Poppins] text-lg font-bold text-[#172B4D]">
                {item.label}
              </h3>

              <p className="mt-1.5 text-sm text-[#172B4D]/60">
                {item.note}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
