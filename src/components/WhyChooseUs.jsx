import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { reasons } from '../data/site'

function WhyChooseUs() {
  return (
    <section id="why-us" className="section-shell">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Por que elegirnos"
          title="La diferencia no es solo mecanica. Tambien es trato, criterio y sensacion de seguridad."
          description="C&C Talleres el Manaba combina experiencia de taller real con una presencia mas actual y una manera de atender que genera confianza inmediata."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {reasons.map((reason, index) => {
            const Icon = reason.icon

            return (
              <Reveal key={reason.title} delay={index * 0.08}>
                <article className="panel h-full p-8">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-[var(--color-accent)]">
                    <Icon size={24} />
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold text-white">{reason.title}</h3>
                  <p className="mt-4 leading-7 text-[var(--color-muted)]">{reason.description}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseUs
