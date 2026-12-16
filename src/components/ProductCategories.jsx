import { useState } from 'react'
import {
  ArrowUpRight,
  BookOpenText,
  Briefcase,
  Building2,
  Check,
  ChevronDown,
  FileSpreadsheet,
  GraduationCap,
  MessageCircle,
  PackageCheck,
  Palette,
  PenTool,
} from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { PRODUCT_CATEGORIES, getWhatsAppUrl } from '../data/siteData'

const CATEGORY_ICONS = {
  GraduationCap,
  Briefcase,
  Building2,
  FileSpreadsheet,
  BookOpenText,
  PenTool,
  Palette,
  PackageCheck,
}

export default function ProductCategories({ onSelectCategory }) {
  const [expandedIds, setExpandedIds] = useState([])

  const toggleCategory = (id) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const allExpanded = expandedIds.length === PRODUCT_CATEGORIES.length

  const toggleAll = () => {
    if (allExpanded) {
      setExpandedIds([])
    } else {
      setExpandedIds(PRODUCT_CATEGORIES.map((c) => c.id))
    }
  }

  const handleExplore = (categoryTitle) => {
    if (onSelectCategory) {
      onSelectCategory(categoryTitle)
    }
    const contactSection = document.getElementById('contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section id="products" className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F28C28]">
              Our Product Range
            </span>
            <h2 className="mt-2 font-[Poppins] text-3xl sm:text-4xl font-bold tracking-tight text-[#172B4D]">
              Stationery Categories &amp; Product Varieties
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#172B4D]/75">
              Select any category below to view available product varieties for
              wholesale and retail supply.
            </p>
          </div>

          <button
            type="button"
            onClick={toggleAll}
            className="self-start md:self-auto inline-flex items-center gap-2 rounded-xl border border-[#172B4D]/15 bg-[#F8F5EF] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#172B4D] transition-colors hover:border-[#F28C28] hover:bg-white cursor-pointer"
          >
            <span>{allExpanded ? 'Collapse All Categories' : 'Expand All Categories'}</span>
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-300 ${
                allExpanded ? 'rotate-180 text-[#F28C28]' : ''
              }`}
            />
          </button>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 items-start">
          {PRODUCT_CATEGORIES.map((category, idx) => {
            const isExpanded = expandedIds.includes(category.id)
            const Icon = CATEGORY_ICONS[category.iconName] || PackageCheck
            const panelId = `category-panel-${category.id}`

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.25) }}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isExpanded
                    ? 'border-[#F28C28]/50 bg-white shadow-md'
                    : 'border-[#172B4D]/10 bg-[#F8F5EF]/55 shadow-2xs hover:border-[#172B4D]/25 hover:bg-white'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleCategory(category.id)}
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  className="flex w-full items-center gap-4 p-4 sm:p-5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#F28C28]"
                >
                  {/* Thumbnail or Consistent Icon Box */}
                  {category.image ? (
                    <div className="h-16 w-16 sm:h-20 sm:w-20 shrink-0 overflow-hidden rounded-xl border border-[#172B4D]/10 bg-[#F1F3F5]">
                      <img
                        src={category.image}
                        alt={category.alt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center rounded-xl bg-[#172B4D] text-[#F28C28]">
                      <Icon className="h-7 w-7 sm:h-8 sm:w-8" strokeWidth={1.75} />
                    </div>
                  )}

                  {/* Category Title & Summary */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-[Poppins] text-lg sm:text-xl font-bold text-[#172B4D] leading-snug">
                        {category.title}
                      </h3>
                      <span className="inline-flex items-center rounded-full bg-[#172B4D]/8 px-2.5 py-0.5 text-[11px] font-semibold text-[#172B4D]/75">
                        {category.varieties.length} varieties
                      </span>
                    </div>
                    <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#172B4D]/75 line-clamp-2">
                      {category.summary}
                    </p>
                  </div>

                  {/* Dropdown Arrow Indicator */}
                  <span
                    aria-hidden="true"
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isExpanded
                        ? 'border-[#F28C28] bg-[#F28C28] text-white rotate-180'
                        : 'border-[#172B4D]/15 bg-white text-[#172B4D]'
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" strokeWidth={2.25} />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#172B4D]/10 bg-[#F8F5EF]/45 px-4 pb-5 pt-4 sm:px-5">
                        <div className="text-xs font-bold uppercase tracking-wider text-[#172B4D]/60">
                          Available Varieties
                        </div>
                        <ul className="mt-3 space-y-2">
                          {category.varieties.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 rounded-xl bg-white px-3.5 py-2.5 text-sm text-[#172B4D] border border-[#172B4D]/8"
                            >
                              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F28C28]/15 text-[#DF7B17]">
                                <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-4 flex flex-wrap items-center gap-3 pt-1">
                          <button
                            type="button"
                            onClick={() => handleExplore(category.title)}
                            className="inline-flex flex-1 min-w-[140px] items-center justify-center gap-1.5 rounded-xl bg-[#172B4D] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#223B66] cursor-pointer"
                          >
                            <span>Enquire via Form</span>
                            <ArrowUpRight className="h-4 w-4" />
                          </button>

                          <a
                            href={getWhatsAppUrl(
                              `Hello SRI RAAM AGENCY, I would like to enquire about ${category.title}.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#F28C28]/45 bg-white px-4 py-2.5 text-sm font-semibold text-[#DF7B17] transition-colors hover:bg-[#F28C28] hover:text-white"
                            aria-label={`Enquire about ${category.title} on WhatsApp`}
                          >
                            <MessageCircle className="h-4 w-4" />
                            <span>WhatsApp</span>
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
