import { motion as Motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, CheckCircle2, Clock3, MapPin, Shield, Sparkles, Star } from 'lucide-react'
import { business } from '../data/site'

function Hero() {
  const { scrollY } = useScroll()
  const yGlow = useTransform(scrollY, [0, 700], [0, 120])
  const yCard = useTransform(scrollY, [0, 700], [0, -40])
  const yBeam = useTransform(scrollY, [0, 700], [0, 70])

  return (
    <section id="hero" className="hero-shell relative isolate overflow-hidden px-5 pb-16 pt-12 lg:px-8 lg:pb-24 lg:pt-16">
      <Motion.div className="hero-orb hero-orb-left" style={{ y: yGlow }} aria-hidden="true" />
      <Motion.div className="hero-orb hero-orb-right" style={{ y: yCard }} aria-hidden="true" />
      <div className="hero-noise pointer-events-none absolute inset-0 opacity-70" />
      <Motion.div className="hero-beam pointer-events-none absolute inset-y-0 right-[8%] hidden w-[24rem] lg:block" style={{ y: yBeam }} />
      <div className="hero-vignette pointer-events-none absolute inset-0" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1fr_1fr]">
        <div className="relative z-10">
          <Motion.span
            className="eyebrow"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {business.name} | confianza inmediata, trato cercano y presencia premium
          </Motion.span>

          <Motion.div
            className="hero-kicker"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
          >
            <span className="hero-kicker-line" />
            <span className="hero-kicker-copy">Villaverde, Madrid</span>
          </Motion.div>

          <Motion.h1
            className="hero-display mt-6 max-w-5xl text-5xl text-white sm:text-6xl lg:text-[6.25rem] lg:leading-[0.88]"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            La confianza se siente
            <br className="hidden lg:block" /> antes del primer diagnostico.
          </Motion.h1>

          <Motion.p
            className="mt-7 max-w-2xl text-lg leading-8 text-[var(--color-muted)] lg:text-[1.14rem] lg:leading-8"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Mas de 20 anos de experiencia, buena atencion y precios asequibles en Villaverde.
            Esta landing convierte ese valor real en una imagen mucho mas potente, moderna y
            pensada para generar conversion.
          </Motion.p>

          <Motion.div
            className="mt-10 grid max-w-2xl gap-3 sm:grid-cols-3"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.28 }}
          >
            <div className="hero-stat-card">
              <span className="hero-stat-value">{business.experience}</span>
              <span className="hero-stat-label">experiencia profesional</span>
            </div>
            <div className="hero-stat-card">
              <span className="hero-stat-value">Precio justo</span>
              <span className="hero-stat-label">sin perder calidad de trato</span>
            </div>
            <div className="hero-stat-card">
              <span className="hero-stat-value">Villaverde</span>
              <span className="hero-stat-label">ubicacion clara y directa</span>
            </div>
          </Motion.div>

          <Motion.div
            className="mt-9 flex flex-col gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.34 }}
          >
            <a href={business.whatsappHref} target="_blank" rel="noreferrer" className="btn-primary">
              Hablar por WhatsApp
              <ArrowRight size={18} />
            </a>
            <a href={business.mapsHref} target="_blank" rel="noreferrer" className="btn-secondary">
              Ver ubicacion
            </a>
          </Motion.div>

          <Motion.div
            className="mt-10 flex flex-wrap gap-4 text-sm text-[var(--color-soft)]"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="hero-pill inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
              <CheckCircle2 size={16} className="text-[var(--color-accent)]" />
              Buena atencion y explicaciones claras
            </div>
            <div className="hero-pill inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
              <Shield size={16} className="text-[var(--color-accent)]" />
              Taller con experiencia consolidada
            </div>
            <div className="hero-pill inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
              <Star size={16} className="text-[var(--color-accent)]" />
              Soluciones razonables para tu bolsillo
            </div>
          </Motion.div>
        </div>

        <Motion.div
          className="relative z-10"
          initial={{ opacity: 0, x: 36 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.25 }}
          style={{ y: yCard }}
        >
          <div className="hero-frame panel relative overflow-hidden p-5 sm:p-7">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(217,164,65,0.18),transparent_46%)]" />
            <div className="absolute inset-x-0 top-0 h-24 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),transparent)]" />
            <div className="relative grid gap-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.24em] text-[var(--color-soft)]">
                    Perfil del taller
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold text-white">
                    Oficio real con una imagen mas fuerte y mejor pensada
                  </h3>
                </div>
                <span className="inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                  Abierto
                </span>
              </div>

              <div className="hero-visual relative overflow-hidden rounded-[2rem] border border-white/10 p-5 sm:p-6">
                <div className="hero-visual-grid" />
                <div className="hero-visual-lines" />
                <div className="hero-visual-car" />
                <div className="hero-visual-light" />
                <div className="hero-visual-reflection" />
                <div className="hero-visual-badge">
                  <Sparkles size={14} />
                  Placeholder editorial
                </div>
                <div className="relative flex min-h-[260px] flex-col justify-between">
                  <div className="max-w-sm">
                    <span className="text-xs uppercase tracking-[0.24em] text-[var(--color-soft)]">
                      Placeholder hero premium
                    </span>
                    <p className="mt-3 text-2xl font-semibold text-white sm:text-[2rem]">
                      Un lienzo visual preparado para fotografia real con look mas cinematografico.
                    </p>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="hero-mini-card rounded-[1.5rem] border border-white/10 bg-black/25 p-4">
                      <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-soft)]">
                        Atencion
                      </p>
                      <p className="mt-2 text-lg font-semibold text-white">Cercana y directa</p>
                    </div>
                    <div className="hero-mini-card rounded-[1.5rem] border border-white/10 bg-black/25 p-4">
                      <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-soft)]">
                        Sensacion
                      </p>
                      <p className="mt-2 text-lg font-semibold text-white">Seriedad y confianza</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  ['Telefono directo', business.phoneDisplay],
                  ['Horario entre semana', '9:00 a 14:00 | 16:00 a 20:00'],
                  ['Sabados', '9:00 a 14:00'],
                  ['Ubicacion', 'Paseo de Talleres 3, Nave 48'],
                ].map(([title, value]) => (
                  <div key={title} className="info-tile rounded-3xl border border-white/10 bg-black/20 p-5">
                    <p className="text-sm text-[var(--color-muted)]">{title}</p>
                    <p className="mt-3 text-lg font-semibold text-white">{value}</p>
                  </div>
                ))}
              </div>

              <div className="confidence-panel rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.12),rgba(255,255,255,0.03))] p-5">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-sm text-[var(--color-muted)]">Lo que debe sentir el cliente</p>
                    <p className="mt-2 text-4xl font-semibold tracking-[-0.05em] text-white">Confianza</p>
                  </div>
                  <div className="grid flex-1 gap-3">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2 text-sm text-[var(--color-muted)]">
                      <Clock3 size={15} className="text-[var(--color-accent)]" />
                      Horario amplio de lunes a sabado
                    </div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2 text-sm text-[var(--color-muted)]">
                      <MapPin size={15} className="text-[var(--color-accent)]" />
                      Ubicacion clara en zona de talleres
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Motion.div>
      </div>
    </section>
  )
}

export default Hero
