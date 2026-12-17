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
    subtitle: '40+ Years in Hosur',
    detail:
      'Established stationery supplier serving local schools, businesses, and families.',
    icon: History,
  },
  {
    key: 'wholesale-retail',
    title: 'Wholesale & Retail',
    isAnimatedYear: false,
    subtitle: 'Flexible Order Volumes',
    detail:
      'Bulk carton pricing for institutions alongside single-item counter purchases.',
    icon: Boxes,
  },
  {
    key: 'company-solutions',
    title: 'Custom & Bulk',
    isAnimatedYear: false,
    subtitle: 'Company Stationery',
    detail:
      'Envelopes, bill books, folders, and tailored workplace supply replenishment.',
    icon: Building2,
  },
  {
    key: 'availability',
    title: '8+ Categories',
    isAnimatedYear: false,
    subtitle: 'Ready-Stock Selection',
    detail:
      'Notebooks, copier paper, writing tools, art supplies, and office essentials.',
    icon: ClipboardCheck,
  },
]

export default function TrustStats() {
  return (
    <section
      aria-label="Business Strengths and Highlights"
      className="bg-white py-8 sm:py-9 border-y border-[#172B4D]/8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className="group flex flex-col rounded-2xl border border-[#172B4D]/10 bg-[#F8F5EF]/65 p-4 sm:p-5 transition-all duration-300 hover:bg-white hover:shadow-md hover:border-[#F28C28]/45"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#172B4D] text-[#F28C28] transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" strokeWidth={1.85} />
                  </div>
                  <h3 className="font-[Poppins] text-[17px] xl:text-[18px] font-bold text-[#172B4D] tracking-tight leading-tight">
                    {item.isAnimatedYear ? (
                      <>
                        {item.titlePrefix}
                        <AnimatedYear target={1982} />
                      </>
                    ) : (
                      item.title
                    )}
                  </h3>
                </div>

                <div className="mt-4 text-xs font-semibold uppercase tracking-[0.08em] text-[#F28C28]">
                  {item.subtitle}
                </div>

                <p className="mt-2 text-sm leading-relaxed text-[#172B4D]/75">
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
