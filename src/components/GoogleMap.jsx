import { MapPin, Navigation, ExternalLink } from 'lucide-react'
import { motion } from 'framer-motion'
import { BRAND } from '../data/siteData'

export default function GoogleMap() {
  return (
    <section
      aria-label="Store Location Map"
      className="py-9 sm:py-11 bg-[#F8F5EF] border-t border-[#172B4D]/8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-3xl border border-[#172B4D]/10 bg-[#F8F5EF]/40 shadow-md"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#172B4D]/10 bg-white px-5 py-4 sm:px-6">
            <div className="flex items-start gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F28C28]/15 text-[#F28C28]">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-[Poppins] text-lg font-bold text-[#172B4D]">
                  Visit Our Store in Hosur
                </h3>
                <p className="text-sm text-[#172B4D]/80">{BRAND.fullAddress}</p>
                <p className="mt-0.5 text-xs text-[#172B4D]/60">
                  Landmark: {BRAND.landmarkNote}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={BRAND.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F28C28] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:bg-[#DF7B17] hover:-translate-y-0.5"
              >
                <Navigation className="h-4 w-4" />
                <span>Get Directions</span>
              </a>
              <a
                href={BRAND.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#172B4D]/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#172B4D] transition-all duration-200 hover:border-[#172B4D] hover:bg-[#F8F5EF]"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Open Google Maps</span>
              </a>
            </div>
          </div>

          <div className="relative h-72 sm:h-80 w-full bg-[#F1F3F5]">
            <iframe
              title="SRI RAAM AGENCY Store Location on Google Maps"
              src={BRAND.mapsEmbedUrl}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
