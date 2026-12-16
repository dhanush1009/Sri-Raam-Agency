import { Camera, UserRound } from 'lucide-react'
import { motion } from 'framer-motion'
import { TEAM_MEMBERS } from '../data/siteData'

export default function Team() {
  return (
    <section id="team" className="py-16 sm:py-20 lg:py-24 bg-white">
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
            Our Team
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#172B4D]/75">
            The people behind Sri Raam Agency&apos;s wholesale coordination and
            retail customer service.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM_MEMBERS.map((member, idx) => (
            <motion.article
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#172B4D]/10 bg-[#F8F5EF]/55 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-md"
            >
              {/* Consistent Photograph Frame */}
              <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#172B4D]/10 bg-[#F1F3F5]">
                {member.photo ? (
                  <img
                    src={member.photo}
                    alt={`${member.name} – ${member.designation}`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-104"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={`${member.slotLabel} photograph placeholder`}
                    className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F8F5EF] via-white to-[#EFE9DC]/65 px-5 text-center"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-dashed border-[#172B4D]/20 bg-white text-[#172B4D]/45 transition-colors duration-300 group-hover:border-[#F28C28]/50 group-hover:text-[#F28C28]">
                      <UserRound className="h-8 w-8" strokeWidth={1.5} />
                    </div>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#172B4D]/60">
                      <Camera className="h-3.5 w-3.5 text-[#F28C28]" />
                      <span>Team Member Photo Placeholder</span>
                    </span>
                  </div>
                )}
              </div>

              {/* Member Details */}
              <div className="flex flex-1 flex-col p-6">
                <span className="inline-flex w-fit items-center rounded-full bg-[#172B4D]/8 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#172B4D]/75">
                  {member.slotLabel}
                </span>

                <h3 className="mt-3 font-[Poppins] text-xl font-bold text-[#172B4D]">
                  {member.name}
                </h3>

                <div className="mt-1 text-sm font-semibold text-[#F28C28]">
                  {member.designation}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#172B4D]/75">
                  {member.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-[#172B4D]/60">
          Team member photographs, names, designations, and bios can be updated in{' '}
          <span className="font-mono font-semibold">TEAM_MEMBERS</span> inside{' '}
          <span className="font-mono font-semibold">src/data/siteData.js</span>.
        </p>
      </div>
    </section>
  )
}
