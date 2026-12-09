import { useEffect, useRef, useState } from 'react'
import { Calendar, Building2, ShoppingBag, Layers } from 'lucide-react'
import { motion, useInView } from 'framer-motion'

function AnimatedYear({ target = 1982 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })
  const [value, setValue] = useState(1940)

  useEffect(() => {
    if (!isInView) return
    const start = 1940
    const duration = 900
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

const STATS = [
  {
    key: 'established',
    value: '1982',
    isAnimatedYear: true,
    label: 'Established Year',
    icon: Calendar,
  },
  {
    key: 'wholesale',
    value: 'Wholesale',
    isAnimatedYear: false,
    label: 'Business Supply',
    icon: Building2,
  },
  {
    key: 'retail',
    value: 'Retail',
    isAnimatedYear: false,
    label: 'Individual Customers',
    icon: ShoppingBag,
  },
  {
    key: 'varieties',
    value: 'All Varieties',
    isAnimatedYear: false,
    label: 'Stationery Products',
    icon: Layers,
  },
]

export default function TrustStats() {
  return (
    <section
      aria-label="Business Experience and Trust Highlights"
      className="bg-white py-12 border-y border-[#172B4D]/8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((item, idx) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group flex items-center gap-4 rounded-2xl border border-[#172B4D]/8 bg-[#F8F5EF]/70 p-6 transition-all duration-300 hover:bg-white hover:shadow-md hover:border-[#F28C28]/40"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#172B4D] text-[#F28C28] transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-6 w-6" strokeWidth={1.9} />
                </div>
                <div>
                  <div className="font-[Poppins] text-2xl font-bold text-[#172B4D] tracking-tight">
                    {item.isAnimatedYear ? <AnimatedYear target={1982} /> : item.value}
                  </div>
                  <div className="mt-0.5 text-sm font-medium text-[#172B4D]/70">
                    {item.label}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
