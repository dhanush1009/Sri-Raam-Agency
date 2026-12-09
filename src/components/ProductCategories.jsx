import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { PRODUCT_CATEGORIES, getWhatsAppUrl } from '../data/siteData'

export default function ProductCategories({ onSelectCategory }) {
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
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F28C28]">
            Our Product Range
          </span>
          <h2 className="mt-2 font-[Poppins] text-3xl sm:text-4xl font-bold tracking-tight text-[#172B4D]">
            Explore Our Product Categories
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#172B4D]/75">
            Complete Stationery Solutions for Every Need.
          </p>
        </motion.div>

        <div className="mt-12 flex flex-wrap justify-center gap-7">
          {PRODUCT_CATEGORIES.map((category, idx) => (
            <motion.article
              key={category.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group flex w-full sm:w-[calc(50%-0.875rem)] lg:w-[calc(33.333%-1.2rem)] flex-col overflow-hidden rounded-2xl border border-[#172B4D]/10 bg-[#F8F5EF]/60 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:bg-white hover:shadow-xl"
            >
              <div className="relative overflow-hidden aspect-[4/3] bg-[#F1F3F5]">
                <img
                  src={category.image}
                  alt={category.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-106"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-[Poppins] text-xl font-bold text-[#172B4D] group-hover:text-[#F28C28] transition-colors">
                    {category.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#172B4D]/75">
                    {category.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#172B4D]/8 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleExplore(category.title)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#172B4D] px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#223B66] cursor-pointer"
                  >
                    <span>Explore</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>

                  <a
                    href={getWhatsAppUrl(
                      `Hello SRI RAAM AGENCY, I would like to enquire about ${category.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#F28C28]/40 bg-white px-4 py-2.5 text-sm font-semibold text-[#F28C28] transition-all duration-200 hover:bg-[#F28C28] hover:text-white"
                    aria-label={`Enquire about ${category.title} on WhatsApp`}
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Enquire</span>
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
