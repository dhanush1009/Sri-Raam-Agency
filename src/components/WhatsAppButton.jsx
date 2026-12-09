import { MessageCircle } from 'lucide-react'
import { getWhatsAppUrl } from '../data/siteData'

export default function WhatsAppButton() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SRI RAAM AGENCY on WhatsApp"
      className="fixed bottom-6 right-6 z-40 group flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3.5 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-[#1EB958] hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
    >
      <MessageCircle className="h-6 w-6 fill-current" />
      <span className="hidden sm:inline text-sm font-semibold pr-1">
        WhatsApp Us
      </span>
    </a>
  )
}
