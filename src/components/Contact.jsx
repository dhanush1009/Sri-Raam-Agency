import { useState, useEffect } from 'react'
import {
  Phone,
  Mail,
  MapPin,
  Navigation,
  MessageCircle,
  Send,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { BRAND, getWhatsAppUrl } from '../data/siteData'
import BrandLogo from './BrandLogo'

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  email: '',
  enquiryType: 'Wholesale',
  message: '',
}

export default function Contact({ selectedCategory }) {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (selectedCategory) {
      setForm((prev) => ({
        ...prev,
        message: `Hello SRI RAAM AGENCY, I would like to enquire about ${selectedCategory}.`,
      }))
      setSubmitted(false)
    }
  }, [selectedCategory])

  const validate = () => {
    const nextErrors = {}
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.'
    }
    const cleanPhone = form.phone.replace(/[\s\-+()]/g, '')
    if (!cleanPhone || !/^\d{10,13}$/.test(cleanPhone)) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.'
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!form.enquiryType) {
      nextErrors.enquiryType = 'Please select an enquiry type.'
    }
    if (!form.message.trim() || form.message.trim().length < 5) {
      nextErrors.message = 'Please enter your enquiry message.'
    }
    return nextErrors
  }

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
    if (submitted) setSubmitted(false)
  }

  const buildWhatsAppSummary = () => {
    return [
      `Hello SRI RAAM AGENCY,`,
      `Name: ${form.fullName.trim()}`,
      `Phone: ${form.phone.trim()}`,
      form.email.trim() ? `Email: ${form.email.trim()}` : null,
      `Enquiry Type: ${form.enquiryType}`,
      `Message: ${form.message.trim()}`,
    ]
      .filter(Boolean)
      .join('\n')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    const whatsappUrl = getWhatsAppUrl(buildWhatsAppSummary())
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    setSubmitted(true)
  }

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 lg:py-24 bg-[#F8F5EF] border-t border-[#172B4D]/8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F28C28]">
            Get In Touch
          </span>
          <h2 className="mt-2 font-[Poppins] text-3xl sm:text-4xl font-bold tracking-tight text-[#172B4D]">
            Contact Sri Raam Agency
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#172B4D]/75">
            Reach out for wholesale pricing, school and corporate supply orders,
            or counter product availability.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Side - Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex flex-col justify-between rounded-3xl bg-[#172B4D] p-7 sm:p-9 text-white shadow-xl"
          >
            <div className="space-y-7">
              <div>
                <BrandLogo variant="dark" size="md" />
                <p className="mt-4 text-sm leading-relaxed text-white/80">
                  {BRAND.tagline}
                </p>
              </div>

              <div className="space-y-5 border-t border-white/12 pt-6">
                {/* Phone Numbers */}
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#F28C28]">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-white/65">
                      Phone
                    </div>
                    <div className="mt-1 flex flex-col gap-1">
                      {BRAND.phones.map((p) => (
                        <a
                          key={p.display}
                          href={p.href}
                          className="font-[Poppins] text-base sm:text-lg font-semibold text-white transition-colors hover:text-[#F28C28]"
                        >
                          {p.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Email Address */}
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#F28C28]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold uppercase tracking-wider text-white/65">
                      Email
                    </div>
                    <a
                      href={BRAND.emailHref}
                      className="mt-1 inline-block break-all text-sm sm:text-base font-semibold text-white transition-colors hover:text-[#F28C28]"
                    >
                      {BRAND.email}
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#F28C28]">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-white/65">
                      Store Address
                    </div>
                    <address className="mt-1 not-italic text-sm sm:text-base leading-relaxed text-white/90">
                      {BRAND.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                    <a
                      href={BRAND.mapsDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F28C28] hover:underline"
                    >
                      <Navigation className="h-3.5 w-3.5" />
                      <span>Get Directions on Google Maps</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/12">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#F28C28] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-md transition-all duration-200 hover:bg-[#DF7B17] hover:-translate-y-0.5"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </motion.div>

          {/* Right Side - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 rounded-3xl border border-[#172B4D]/10 bg-white p-7 sm:p-9 shadow-sm"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-semibold text-[#172B4D]"
                  >
                    Full Name <span className="text-[#F28C28]">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    placeholder="Enter your full name"
                    className={`mt-1.5 w-full rounded-xl border bg-[#F8F5EF]/50 px-4 py-3 text-sm text-[#172B4D] placeholder:text-[#172B4D]/40 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.fullName
                        ? 'border-red-500 focus:ring-red-200'
                        : 'border-[#172B4D]/15 focus:border-[#F28C28] focus:ring-[#F28C28]/20'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-[#172B4D]"
                  >
                    Phone Number <span className="text-[#F28C28]">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="Enter 10-digit phone number"
                    className={`mt-1.5 w-full rounded-xl border bg-[#F8F5EF]/50 px-4 py-3 text-sm text-[#172B4D] placeholder:text-[#172B4D]/40 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.phone
                        ? 'border-red-500 focus:ring-red-200'
                        : 'border-[#172B4D]/15 focus:border-[#F28C28] focus:ring-[#F28C28]/20'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-[#172B4D]"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@example.com"
                    className={`mt-1.5 w-full rounded-xl border bg-[#F8F5EF]/50 px-4 py-3 text-sm text-[#172B4D] placeholder:text-[#172B4D]/40 focus:bg-white focus:outline-none focus:ring-2 ${
                      errors.email
                        ? 'border-red-500 focus:ring-red-200'
                        : 'border-[#172B4D]/15 focus:border-[#F28C28] focus:ring-[#F28C28]/20'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiryType"
                    className="block text-sm font-semibold text-[#172B4D]"
                  >
                    Enquiry Type <span className="text-[#F28C28]">*</span>
                  </label>
                  <select
                    id="enquiryType"
                    name="enquiryType"
                    value={form.enquiryType}
                    onChange={(e) => handleChange('enquiryType', e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#172B4D]/15 bg-[#F8F5EF]/50 px-4 py-3 text-sm text-[#172B4D] focus:bg-white focus:border-[#F28C28] focus:outline-none focus:ring-2 focus:ring-[#F28C28]/20"
                  >
                    <option value="Wholesale">Wholesale</option>
                    <option value="Retail">Retail</option>
                    <option value="Company / Custom Stationery">Company / Custom Stationery</option>
                    <option value="Own-Brand Notebooks">Own-Brand Notebooks</option>
                    <option value="General">General</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-[#172B4D]"
                >
                  Message <span className="text-[#F28C28]">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Tell us about the stationery items or quantities you need..."
                  className={`mt-1.5 w-full rounded-xl border bg-[#F8F5EF]/50 px-4 py-3 text-sm text-[#172B4D] placeholder:text-[#172B4D]/40 focus:bg-white focus:outline-none focus:ring-2 ${
                    errors.message
                      ? 'border-red-500 focus:ring-red-200'
                      : 'border-[#172B4D]/15 focus:border-[#F28C28] focus:ring-[#F28C28]/20'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                    <AlertCircle className="h-3.5 w-3.5" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#172B4D] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-md transition-all duration-200 hover:bg-[#223B66] hover:-translate-y-0.5 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Enquiry</span>
                </button>
                <span className="text-xs text-[#172B4D]/65">
                  Opens WhatsApp with your enquiry details for fast response.
                </span>
              </div>

              {submitted && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
                  <div>
                    <p className="font-semibold">
                      Your enquiry details are ready on WhatsApp!
                    </p>
                    <p className="mt-0.5 text-emerald-800/80">
                      If WhatsApp did not open automatically,{' '}
                      <a
                        href={getWhatsAppUrl(buildWhatsAppSummary())}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold underline hover:text-emerald-950"
                      >
                        click here to send your enquiry
                      </a>
                      .
                    </p>
                  </div>
                </div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
