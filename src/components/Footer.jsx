import { Camera, MapPin, MessageCircleMore, Phone } from 'lucide-react'
import { business } from '../data/site'

function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-8 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-white">
            {business.name}
          </p>
          <p className="mt-2 max-w-xl text-sm text-[var(--color-soft)]">
            Taller mecanico con mas de 20 anos de experiencia, trato cercano y soluciones pensadas
            para dar confianza sin disparar el presupuesto.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 text-sm text-[var(--color-muted)]">
          <a href={business.phoneHref} className="inline-flex items-center gap-2 transition hover:text-white">
            <Phone size={16} />
            {business.phoneDisplay}
          </a>
          <a
            href={business.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 transition hover:text-white"
          >
            <MessageCircleMore size={16} />
            WhatsApp
          </a>
          <a
            href={business.mapsHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 transition hover:text-white"
          >
            <MapPin size={16} />
            Villaverde
          </a>
          <a href="#gallery" className="inline-flex items-center gap-2 transition hover:text-white">
            <Camera size={16} />
            Ver instalaciones
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
