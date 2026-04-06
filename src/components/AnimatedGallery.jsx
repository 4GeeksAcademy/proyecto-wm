import { motion as Motion, useScroll, useTransform } from 'framer-motion'
import { Aperture } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { galleryItems } from '../data/site'

function AnimatedGallery() {
  const { scrollYProgress } = useScroll()
  const y = useTransform(scrollYProgress, [0, 1], [0, -30])

  return (
    <section id="gallery" className="section-shell">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Galeria visual"
          title="Una escena elegante para presentar el taller con mas fuerza, mas ritmo y mejor percepcion."
          description="Hasta contar con fotografias reales, la galeria queda preparada con placeholders premium y composiciones visuales mas cinematograficas."
          align="center"
        />

        <Motion.div className="mt-12 grid gap-6 lg:grid-cols-12" style={{ y }}>
          {galleryItems.map((item, index) => (
            <Reveal
              key={item.title}
              delay={index * 0.08}
              className={index === 0 || index === 3 ? 'lg:col-span-7' : 'lg:col-span-5'}
            >
              <article className="gallery-card group panel relative h-full min-h-[320px] overflow-hidden p-6 sm:p-8">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(217,164,65,0.22),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(255,90,54,0.18),transparent_38%)] opacity-80 transition duration-700 group-hover:scale-[1.04]" />
                <div className="gallery-sheen absolute inset-0 opacity-0 transition duration-700 group-hover:opacity-100" />
                <div className="absolute inset-x-5 bottom-5 top-20 rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.12),rgba(255,255,255,0.02))]" />
                <div className="absolute inset-x-10 top-28 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                <div className="gallery-placeholder absolute inset-x-8 bottom-8 top-28 rounded-[1.6rem]" />
                <div className="gallery-icon-badge">
                  <Aperture size={14} />
                  Visual placeholder
                </div>
                <div className="relative flex h-full flex-col justify-between">
                  <div>
                    <span className="text-xs uppercase tracking-[0.24em] text-[var(--color-soft)]">
                      {item.category}
                    </span>
                    <h3 className="mt-3 text-3xl font-semibold text-white">{item.title}</h3>
                    <p className="mt-4 inline-flex rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs uppercase tracking-[0.18em] text-[var(--color-soft)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                      {item.placeholder}
                    </p>
                  </div>
                  <p className="max-w-md leading-7 text-[var(--color-muted)]">{item.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </Motion.div>
      </div>
    </section>
  )
}

export default AnimatedGallery
