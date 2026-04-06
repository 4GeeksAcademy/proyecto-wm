import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { business, contactDetails } from '../data/site'

function Contact() {
  return (
    <section id="contact" className="section-shell">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <SectionHeading
            eyebrow="Contacto"
            title="Llamanos, escribenos o ven directo al taller."
            description="Estamos en Villaverde y atendemos con un horario amplio para que pedir cita o resolver una duda sea rapido y sencillo."
          />

          <div className="mt-8 space-y-4">
            {contactDetails.map((detail, index) => {
              const Icon = detail.icon

              return (
                <Reveal key={detail.label} delay={index * 0.08}>
                  <a
                    href={detail.href ?? '#contact'}
                    target={detail.href?.startsWith('http') ? '_blank' : undefined}
                    rel={detail.href?.startsWith('http') ? 'noreferrer' : undefined}
                    className="flex items-center gap-4 rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-5 transition hover:bg-white/[0.06]"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-[var(--color-accent)]">
                      <Icon size={20} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-soft)]">
                        {detail.label}
                      </p>
                      <p className="mt-1 text-white">{detail.value}</p>
                    </div>
                  </a>
                </Reveal>
              )
            })}
          </div>
        </div>

        <Reveal>
          <form className="panel p-8 sm:p-10">
            <div className="grid gap-5 md:grid-cols-2">
              <label className="field-shell">
                <span>Nombre</span>
                <input type="text" placeholder="Tu nombre" />
              </label>
              <label className="field-shell">
                <span>Telefono</span>
                <input type="tel" placeholder="695 133 828" />
              </label>
              <label className="field-shell">
                <span>Email</span>
                <input type="email" placeholder="tu@email.com" />
              </label>
              <label className="field-shell">
                <span>Vehiculo</span>
                <input type="text" placeholder="Marca, modelo y ano" />
              </label>
            </div>

            <label className="field-shell mt-5">
              <span>Servicio</span>
              <select defaultValue="Revision o mantenimiento">
                <option>Revision o mantenimiento</option>
                <option>Diagnosis de averia</option>
                <option>Frenos o suspension</option>
                <option>Puesta a punto general</option>
              </select>
            </label>

            <label className="field-shell mt-5">
              <span>Mensaje</span>
              <textarea
                rows="5"
                placeholder="Describe el problema, el servicio que necesitas o cuando te vendria bien pasar."
              />
            </label>

            <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-sm text-sm text-[var(--color-soft)]">
                Si prefieres una via directa, tambien puedes escribir por WhatsApp al {business.phoneDisplay}.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a href={business.whatsappHref} target="_blank" rel="noreferrer" className="btn-primary">
                  Escribir por WhatsApp
                </a>
                <a href={business.mapsHref} target="_blank" rel="noreferrer" className="btn-secondary">
                  Ver ubicacion
                </a>
              </div>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

export default Contact
