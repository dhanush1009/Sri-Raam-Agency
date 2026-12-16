import { BookOpenText, Camera, MessageCircle, Ruler, Tag } from 'lucide-react'
import { motion } from 'framer-motion'
import { OWN_NOTEBOOK_COLLECTION, getWhatsAppUrl } from '../data/siteData'
import { BrandMark } from './BrandLogo'

export default function OwnNotebooks() {
  return (
    <section
      id="own-notebooks"
      className="py-16 sm:py-20 lg:py-24 bg-[#F8F5EF] border-y border-[#172B4D]/8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#F28C28]">
              <BookOpenText className="h-4 w-4" />
              <span>Sri Raam Agency Exclusive</span>
            </div>
            <h2 className="mt-2 font-[Poppins] text-3xl sm:text-4xl font-bold tracking-tight text-[#172B4D]">
              Our Own Notebook Collection
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#172B4D]/75">
              Dedicated showcase for Sri Raam Agency&apos;s own-brand notebooks,
              registers, and writing pads—available for wholesale and retail
              orders.
            </p>
          </div>

          <div className="inline-flex items-center gap-3 self-start lg:self-auto rounded-2xl border border-[#172B4D]/10 bg-white px-4 py-3 shadow-2xs">
            <BrandMark className="h-11 w-12 shrink-0" />
            <div className="text-left">
              <div className="font-[Poppins] text-sm font-bold text-[#172B4D] leading-tight">
                Sri Raam Agency Brand
              </div>
              <div className="text-xs text-[#172B4D]/65">
                Custom &amp; Bulk Notebook Supply
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {OWN_NOTEBOOK_COLLECTION.map((notebook, idx) => (
            <motion.article
              key={notebook.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#172B4D]/10 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Product Image or Clearly Marked Editable Placeholder */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F1F3F5] border-b border-[#172B4D]/8">
                {notebook.image ? (
                  <img
                    src={notebook.image}
                    alt={notebook.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={`${notebook.seriesTitle} photograph placeholder`}
                    className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F8F5EF] via-white to-[#EFE9DC]/65 px-5 text-center"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#172B4D]/8 text-[#172B4D]">
                      <Camera className="h-6 w-6" strokeWidth={1.75} />
                    </div>
                    <span className="mt-3 text-xs font-semibold uppercase tracking-wider text-[#DF7B17]">
                      {notebook.slotLabel}
                    </span>
                    <p className="mt-1 text-xs text-[#172B4D]/65 max-w-[230px]">
                      Notebook photograph placeholder — upload actual brand product photo
                    </p>
                  </div>
                )}

                {/* Own-Brand Seal Overlay */}
                <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-2.5 py-1 shadow-xs border border-[#172B4D]/10 backdrop-blur-xs">
                  <BrandMark className="h-7 w-8" padding="p-0" />
                  <span className="text-[11px] font-semibold text-[#172B4D]">
                    Own Brand
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#F28C28]">
                    <Tag className="h-3.5 w-3.5 shrink-0" />
                    <span>{notebook.brandName}</span>
                  </div>

                  <h3 className="mt-1.5 font-[Poppins] text-xl font-bold text-[#172B4D]">
                    {notebook.seriesTitle}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#172B4D]/75">
                    {notebook.description}
                  </p>

                  {/* Available Varieties */}
                  <div className="mt-4">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#172B4D]/55">
                      Available Varieties
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {notebook.varieties.map((variety) => (
                        <span
                          key={variety}
                          className="rounded-lg border border-[#172B4D]/10 bg-[#F8F5EF] px-2.5 py-1 text-xs font-medium text-[#172B4D]"
                        >
                          {variety}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Sizes & Specifications */}
                  <div className="mt-5 rounded-xl border border-[#172B4D]/8 bg-[#F8F5EF]/60 p-3.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#172B4D]/65">
                      <Ruler className="h-3.5 w-3.5 text-[#F28C28]" />
                      <span>Sizes &amp; Specifications</span>
                    </div>
                    <dl className="mt-2 space-y-1.5 text-xs">
                      {notebook.specs.map((spec) => (
                        <div
                          key={spec.label}
                          className="flex items-start justify-between gap-3 border-b border-[#172B4D]/6 pb-1 last:border-b-0 last:pb-0"
                        >
                          <dt className="font-medium text-[#172B4D]/70 shrink-0">
                            {spec.label}:
                          </dt>
                          <dd className="text-right font-semibold text-[#172B4D]">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#172B4D]/8">
                  <a
                    href={getWhatsAppUrl(
                      `Hello SRI RAAM AGENCY, I would like to enquire about your own-brand notebooks (${notebook.seriesTitle}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#172B4D] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#223B66]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#F28C28]" />
                    <span>Enquire About Own-Brand Notebooks</span>
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-[#172B4D]/60">
          More own-brand notebook lines, photographs, and exact specifications can be
          added to <span className="font-mono font-semibold">OWN_NOTEBOOK_COLLECTION</span> in{' '}
          <span className="font-mono font-semibold">src/data/siteData.js</span>.
        </p>
      </div>
    </section>
  )
}
