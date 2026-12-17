import { Phone, Mail, MapPin, Navigation, MessageCircle, ChevronRight } from 'lucide-react'
import { BRAND, NAV_LINKS, getWhatsAppUrl } from '../data/siteData'
import BrandLogo from './BrandLogo'

const FOOTER_PRODUCTS = [
  { label: 'School Stationery', target: 'products' },
  { label: 'Office Stationery', target: 'products' },
  { label: 'Company Stationery', target: 'products' },
  { label: 'Paper Products', target: 'products' },
  { label: 'Own-Brand Notebooks', target: 'own-notebooks' },
  { label: 'Writing & Art Supplies', target: 'products' },
]

export default function Footer() {
  const handleScroll = (e, id) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const quickLinks = [...NAV_LINKS, { id: 'contact', label: 'Contact' }]

  return (
    <footer className="bg-[#172B4D] text-white border-t-4 border-[#F28C28]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <a
              href="#home"
              onClick={(e) => handleScroll(e, 'home')}
              className="inline-block focus:outline-none"
              aria-label="SRI RAAM AGENCY Home"
            >
              <BrandLogo variant="dark" size="md" />
            </a>

            <p className="max-w-sm text-sm leading-relaxed text-white/75">
              {BRAND.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#F28C28] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#DF7B17]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp Enquiry</span>
              </a>

              <a
                href={BRAND.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/8 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/15"
              >
                <Navigation className="h-3.5 w-3.5 text-[#F28C28]" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="font-[Poppins] text-xs font-bold uppercase tracking-[0.14em] !text-[#F28C28]">
              Quick Links
            </h4>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-y-2 gap-x-4 text-sm text-white/80">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleScroll(e, link.id)}
                    className="group inline-flex items-center gap-1 transition-colors hover:text-[#F28C28]"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-[#F28C28]/70 transition-transform group-hover:translate-x-0.5" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Range */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="font-[Poppins] text-xs font-bold uppercase tracking-[0.14em] !text-[#F28C28]">
              Product Range
            </h4>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-y-2 gap-x-4 text-sm text-white/80">
              {FOOTER_PRODUCTS.map((item) => (
                <li key={item.label}>
                  <a
                    href={`#${item.target}`}
                    onClick={(e) => handleScroll(e, item.target)}
                    className="group inline-flex items-center gap-1 transition-colors hover:text-[#F28C28]"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-[#F28C28]/70 transition-transform group-hover:translate-x-0.5" />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="sm:col-span-2 lg:col-span-3 space-y-3.5">
            <h4 className="font-[Poppins] text-xs font-bold uppercase tracking-[0.14em] !text-[#F28C28]">
              Contact &amp; Store
            </h4>
            <div className="space-y-3 text-sm text-white/85">
              <div className="flex items-start gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#F28C28]">
                  <Phone className="h-3.5 w-3.5" />
                </span>
                <div className="flex flex-wrap gap-x-3 gap-y-0.5 pt-0.5">
                  {BRAND.phones.map((p) => (
                    <a
                      key={p.display}
                      href={p.href}
                      className="hover:text-[#F28C28] transition-colors font-medium"
                    >
                      {p.display}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#F28C28]">
                  <Mail className="h-3.5 w-3.5" />
                </span>
                <a
                  href={BRAND.emailHref}
                  className="pt-0.5 break-all hover:text-[#F28C28] transition-colors font-medium"
                >
                  {BRAND.email}
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#F28C28]">
                  <MapPin className="h-3.5 w-3.5" />
                </span>
                <span className="pt-0.5 text-xs sm:text-sm leading-relaxed text-white/80">
                  {BRAND.fullAddress}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 border-t border-white/12 pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/65">
          <p>&copy; {new Date().getFullYear()} SRI RAAM AGENCY. All Rights Reserved.</p>
          <p>Wholesale &amp; Retail Stationery Supplier &bull; Hosur &bull; Est. 1982</p>
        </div>
      </div>
    </footer>
  )
}
