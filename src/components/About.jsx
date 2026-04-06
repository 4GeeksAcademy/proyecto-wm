import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { stats } from '../data/site'

function About() {
  return (
    <section id="about" className="section-shell">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <Reveal>
          <div className="panel h-full overflow-hidden p-8 sm:p-10">
            <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-6">
              <span className="eyebrow">Sobre C&C Talleres el Manaba</span>
              <h3 className="mt-4 text-3xl font-semibold text-white">
                Mas de dos decadas trabajando coches y tratando bien a la gente.
              </h3>
              <p className="mt-5 leading-7 text-[var(--color-muted)]">
                La fuerza del taller esta en su experiencia real. Esta version de la landing traduce
                ese valor a una imagen mas exclusiva, clara y convincente, sin perder cercania ni
                autenticidad.
              </p>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-[1.75rem] border border-white/10 bg-black/20 p-5">
                  <p className="text-3xl font-semibold tracking-[-0.05em] text-white">{stat.value}</p>
                  <p className="mt-2 text-sm text-[var(--color-soft)]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div>
          <SectionHeading
            eyebrow="Metodo de trabajo"
            title="Una forma de trabajar clara, directa y pensada para convertir confianza en fidelidad."
            description="La experiencia premium no siempre depende del lujo. Depende de hacer bien lo importante y transmitir seguridad en cada etapa."
          />

          <div className="mt-8 space-y-4">
            {[
              'Escuchamos primero el problema y el uso real del coche antes de proponer nada.',
              'Revisamos con criterio para detectar la causa y no ir cambiando piezas a ciegas.',
              'Planteamos una solucion clara, con un coste razonable y sin rodeos innecesarios.',
              'Entregamos el vehiculo con explicacion final para que el cliente salga tranquilo.',
            ].map((step, index) => (
              <Reveal key={step} delay={index * 0.08}>
                <div className="flex gap-4 rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)]/15 text-sm font-semibold text-[var(--color-accent)]">
                    0{index + 1}
                  </span>
                  <p className="pt-2 text-[var(--color-muted)]">{step}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
