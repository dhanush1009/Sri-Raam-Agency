import { PenTool, Phone, MapPin } from 'lucide-react'
import { BRAND } from '../data/siteData'

const QUICK_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'products', label: 'Products' },
  { id: 'customers', label: 'Customers' },
  { id: 'contact', label: 'Contact' },
]

export default function Footer() {
  const handleScroll = (e, id) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer className="bg-[#172B4D] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#F28C28]">
                <PenTool className="h-5 w-5" />
              </span>
              <div>
                <div className="font-[Poppins] text-xl font-bold tracking-tight text-white">
                  {BRAND.name}
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F28C28]">
                  Since 1982
                </div>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-white/75">
              &ldquo;{BRAND.tagline}&rdquo;
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-[Poppins] text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              {QUICK_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleScroll(e, link.id)}
                    className="transition-colors hover:text-[#F28C28]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-[Poppins] text-sm font-bold uppercase tracking-wider text-white">
              Contact Details
            </h4>
            <div className="space-y-3 text-sm text-white/80">
              <div className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#F28C28] mt-1" />
                <div className="flex flex-col gap-1">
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
                <MapPin className="h-4 w-4 shrink-0 text-[#F28C28] mt-1" />
                <span>Hosur – 635109.</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
          <p>&copy; 2026 SRI RAAM AGENCY. All Rights Reserved.</p>
          <p>Wholesale &amp; Retail Stationery Supplier &bull; Hosur</p>
        </div>
      </div>
    </footer>
  )
}
