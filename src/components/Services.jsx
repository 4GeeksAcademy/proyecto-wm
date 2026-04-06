import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { services } from '../data/site'

function Services() {
  return (
    <section id="services" className="section-shell pt-0">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Servicios"
          title="Servicios pensados para resolver, mantener y darte tranquilidad."
          description="No se trata de sonar sofisticado. Se trata de hacer bien el trabajo, cuidar el coche y ayudarte a decidir con informacion clara."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon

            return (
              <Reveal key={service.title} delay={index * 0.08}>
                <article className="panel h-full p-8">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-[var(--color-accent)]">
                      <Icon size={24} />
                    </div>
                    <span className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-[var(--color-soft)]">
                      Real y util
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl font-semibold text-white">{service.title}</h3>
                  <p className="mt-4 leading-7 text-[var(--color-muted)]">{service.description}</p>

                  <ul className="mt-6 space-y-3 text-sm text-[var(--color-soft)]">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-3">
                        <span className="h-2 w-2 rounded-full bg-[var(--color-accent)]" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Services
