import { Phone, Mail, MapPin } from 'lucide-react'
import { BRAND, NAV_LINKS } from '../data/siteData'
import BrandLogo from './BrandLogo'

export default function Footer() {
  const handleScroll = (e, id) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const quickLinks = [...NAV_LINKS, { id: 'contact', label: 'Contact' }]

  return (
    <footer className="bg-[#172B4D] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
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
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-[Poppins] text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-y-2.5 gap-x-4 text-sm text-white/75">
              {quickLinks.map((link) => (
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
                <Mail className="h-4 w-4 shrink-0 text-[#F28C28] mt-1" />
                <a
                  href={BRAND.emailHref}
                  className="break-all hover:text-[#F28C28] transition-colors font-medium"
                >
                  {BRAND.email}
                </a>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#F28C28] mt-1" />
                <span className="leading-relaxed">{BRAND.fullAddress}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
          <p>&copy; {new Date().getFullYear()} SRI RAAM AGENCY. All Rights Reserved.</p>
          <p>Wholesale &amp; Retail Stationery Supplier &bull; Hosur &bull; Est. 1982</p>
        </div>
      </div>
    </footer>
  )
}
