import { motion } from 'framer-motion'

function SchoolsIllustration() {
  return (
    <svg viewBox="0 0 160 110" className="h-28 w-auto mx-auto" fill="none" aria-hidden="true">
      <rect x="20" y="34" width="120" height="62" rx="10" fill="#F8F5EF" stroke="#172B4D" strokeWidth="2.5" />
      <path d="M14 38L80 12L146 38" stroke="#172B4D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="#FFFFFF" />
      <rect x="66" y="60" width="28" height="36" rx="4" fill="#172B4D" />
      <circle cx="80" cy="30" r="7" fill="#F28C28" />
      <rect x="34" y="52" width="18" height="18" rx="3" fill="#FFFFFF" stroke="#172B4D" strokeWidth="2" />
      <rect x="108" y="52" width="18" height="18" rx="3" fill="#FFFFFF" stroke="#172B4D" strokeWidth="2" />
      <path d="M38 96H122" stroke="#F28C28" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

function CorporateIllustration() {
  return (
    <svg viewBox="0 0 160 110" className="h-28 w-auto mx-auto" fill="none" aria-hidden="true">
      <rect x="32" y="18" width="56" height="78" rx="6" fill="#FFFFFF" stroke="#172B4D" strokeWidth="2.5" />
      <rect x="88" y="34" width="40" height="62" rx="6" fill="#F8F5EF" stroke="#172B4D" strokeWidth="2.5" />
      <rect x="44" y="32" width="12" height="12" rx="2" fill="#F28C28" />
      <rect x="64" y="32" width="12" height="12" rx="2" fill="#172B4D" opacity="0.2" />
      <rect x="44" y="52" width="12" height="12" rx="2" fill="#172B4D" opacity="0.2" />
      <rect x="64" y="52" width="12" height="12" rx="2" fill="#F28C28" opacity="0.7" />
      <rect x="98" y="48" width="20" height="8" rx="2" fill="#172B4D" opacity="0.2" />
      <rect x="98" y="64" width="20" height="8" rx="2" fill="#172B4D" opacity="0.2" />
      <rect x="52" y="76" width="16" height="20" rx="2" fill="#172B4D" />
      <path d="M22 96H138" stroke="#172B4D" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

function RetailIllustration() {
  return (
    <svg viewBox="0 0 160 110" className="h-28 w-auto mx-auto" fill="none" aria-hidden="true">
      <rect x="44" y="36" width="72" height="58" rx="10" fill="#FFFFFF" stroke="#172B4D" strokeWidth="2.5" />
      <path d="M62 36V28C62 18.059 70.059 10 80 10C89.941 10 98 18.059 98 28V36" stroke="#172B4D" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="56" y="48" width="22" height="30" rx="3" fill="#F8F5EF" stroke="#172B4D" strokeWidth="2" />
      <line x1="62" y1="56" x2="72" y2="56" stroke="#F28C28" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="62" y1="64" x2="72" y2="64" stroke="#172B4D" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
      <path d="M90 78L102 46L108 49L96 81L90 78Z" fill="#F28C28" stroke="#172B4D" strokeWidth="1.8" />
      <circle cx="80" cy="94" r="2" fill="#172B4D" opacity="0.2" />
    </svg>
  )
}

function WholesaleIllustration() {
  return (
    <svg viewBox="0 0 160 110" className="h-28 w-auto mx-auto" fill="none" aria-hidden="true">
      <rect x="24" y="54" width="52" height="40" rx="5" fill="#F8F5EF" stroke="#172B4D" strokeWidth="2.5" />
      <rect x="84" y="54" width="52" height="40" rx="5" fill="#FFFFFF" stroke="#172B4D" strokeWidth="2.5" />
      <rect x="54" y="18" width="52" height="36" rx="5" fill="#FFFFFF" stroke="#172B4D" strokeWidth="2.5" />
      <rect x="74" y="18" width="12" height="14" rx="2" fill="#F28C28" />
      <rect x="44" y="54" width="12" height="14" rx="2" fill="#F28C28" />
      <rect x="104" y="54" width="12" height="14" rx="2" fill="#172B4D" opacity="0.2" />
      <line x1="16" y1="94" x2="144" y2="94" stroke="#172B4D" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

const CUSTOMER_SEGMENTS = [
  {
    title: 'Schools & Educational Institutions',
    subtitle: 'Academic supplies, notebooks, geometry sets, and classroom essentials.',
    Illustration: SchoolsIllustration,
  },
  {
    title: 'Corporate Offices & Companies',
    subtitle: 'Business letterheads, office files, printing paper, and workplace supplies.',
    Illustration: CorporateIllustration,
  },
  {
    title: 'Retail Customers',
    subtitle: 'Everyday stationery for students, professionals, and personal use.',
    Illustration: RetailIllustration,
  },
  {
    title: 'Wholesale & Bulk Buyers',
    subtitle: 'Reliable volume supply with competitive pricing for businesses and resellers.',
    Illustration: WholesaleIllustration,
  },
]

export default function Customers() {
  return (
    <section id="customers" className="py-16 sm:py-20 lg:py-24 bg-white">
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
            Serving Diverse Customer Needs
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CUSTOMER_SEGMENTS.map((segment, idx) => {
            const Illustration = segment.Illustration
            return (
              <motion.div
                key={segment.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group flex flex-col items-center text-center rounded-2xl border border-[#172B4D]/10 bg-[#F8F5EF]/60 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:bg-white hover:shadow-lg hover:border-[#F28C28]/40"
              >
                <div className="mb-5 w-full rounded-xl bg-white p-4 border border-[#172B4D]/6 transition-transform duration-300 group-hover:scale-103">
                  <Illustration />
                </div>

                <h3 className="font-[Poppins] text-lg font-bold text-[#172B4D]">
                  {segment.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#172B4D]/75">
                  {segment.subtitle}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
