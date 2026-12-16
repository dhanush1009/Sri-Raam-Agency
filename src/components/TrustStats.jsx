import { useEffect, useRef, useState } from 'react'
import { History, Boxes, Building2, ClipboardCheck } from 'lucide-react'
import { motion, useInView } from 'framer-motion'

function AnimatedYear({ target = 1982 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })
  const [value, setValue] = useState(1940)

  useEffect(() => {
    if (!isInView) return
    const start = 1940
    const duration = 850
    const startTime = performance.now()
    let frameId

    const tick = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(start + (target - start) * eased))
      if (progress < 1) {
        frameId = requestAnimationFrame(tick)
      }
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [isInView, target])

  return <span ref={ref}>{value}</span>
}

const HIGHLIGHTS = [
  {
    key: 'heritage',
    titlePrefix: 'Since ',
    isAnimatedYear: true,
    subtitle: '40+ Years of Stationery Expertise',
    detail: 'Serving Hosur schools, industries, and families for over four decades.',
    icon: History,
  },
  {
    key: 'wholesale-retail',
    title: 'Wholesale & Retail',
    isAnimatedYear: false,
    subtitle: 'Flexible Order Quantities',
    detail: 'Bulk carton pricing for institutions and counter sales for everyday buyers.',
    icon: Boxes,
  },
  {
    key: 'company-solutions',
    title: 'Custom & Bulk',
    isAnimatedYear: false,
    subtitle: 'Company Stationery Solutions',
    detail: 'Envelopes, bill books, folders, and tailored workplace supply replenishment.',
    icon: Building2,
  },
  {
    key: 'availability',
    title: '8+ Categories',
    isAnimatedYear: false,
    subtitle: 'Wide Ready-Stock Availability',
    detail: 'Notebooks, paper reams, writing instruments, art supplies, and office tools.',
    icon: ClipboardCheck,
  },
]

export default function TrustStats() {
  return (
    <section
      aria-label="Business Strengths and Highlights"
      className="bg-white py-12 border-y border-[#172B4D]/8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className="group flex flex-col justify-between rounded-2xl border border-[#172B4D]/8 bg-[#F8F5EF]/65 p-5 sm:p-6 transition-all duration-300 hover:bg-white hover:shadow-md hover:border-[#F28C28]/40"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#172B4D] text-[#F28C28] transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" strokeWidth={1.85} />
                  </div>
                  <div>
                    <div className="font-[Poppins] text-lg sm:text-xl font-bold text-[#172B4D] tracking-tight leading-snug">
                      {item.isAnimatedYear ? (
                        <>
                          {item.titlePrefix}
                          <AnimatedYear target={1982} />
                        </>
                      ) : (
                        item.title
                      )}
                    </div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#F28C28] mt-0.5">
                      {item.subtitle}
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#172B4D]/75">
                  {item.detail}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
