import { MessageCircleMore } from 'lucide-react'
import { motion as Motion } from 'framer-motion'
import { business } from '../data/site'

function FloatingWhatsAppButton() {
  return (
    <Motion.a
      href={business.whatsappHref}
      target="_blank"
      rel="noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex h-[3.75rem] w-[3.75rem] items-center justify-center rounded-full border border-white/20 bg-[var(--color-whatsapp)] text-white shadow-[0_18px_60px_rgba(37,211,102,0.35)]"
      initial={{ opacity: 0, scale: 0.8, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.97 }}
    >
      <MessageCircleMore size={26} />
    </Motion.a>
  )
}

export default FloatingWhatsAppButton
