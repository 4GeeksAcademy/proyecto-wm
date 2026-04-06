import { ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import { business } from '../data/site'

function FinalCTA() {
  return (
    <section className="px-5 pb-16 lg:px-8 lg:pb-24">
      <Reveal className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(217,164,65,0.18),rgba(255,90,54,0.08),rgba(255,255,255,0.03))] px-8 py-10 shadow-[0_30px_100px_rgba(0,0,0,0.35)] sm:px-10 lg:flex lg:items-center lg:justify-between">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.14),transparent_32%)]" />
          <div className="relative">
            <span className="eyebrow">Reserva tu cita</span>
            <h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.05em] text-white">
              Tu proxima revision puede empezar hoy mismo con una llamada o un WhatsApp.
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-[var(--color-muted)]">
              C&C Talleres el Manaba combina experiencia, trato cercano y precios razonables para
              que pedir cita resulte facil y transmita confianza desde el primer contacto.
            </p>
          </div>

          <a href={business.phoneHref} className="btn-primary relative mt-8 lg:mt-0">
            Llamar ahora
            <ArrowUpRight size={18} />
          </a>
        </div>
      </Reveal>
    </section>
  )
}

export default FinalCTA
