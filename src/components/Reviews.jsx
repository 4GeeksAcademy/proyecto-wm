import { Star } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { reviews } from '../data/site'

function Reviews() {
  return (
    <section id="reviews" className="section-shell pt-0">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Resenas"
          title="Resenas creibles para reforzar la sensacion de cercania, seriedad y buen servicio."
          description="La seccion queda preparada para una demo comercial clara y convincente, a la espera de integrar opiniones reales del negocio."
          align="center"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <Reveal key={review.name} delay={index * 0.08}>
              <article className="panel h-full p-8">
                <div className="flex gap-1 text-[var(--color-accent)]">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star key={starIndex} size={18} fill="currentColor" />
                  ))}
                </div>
                <p className="mt-6 text-lg leading-8 text-white">"{review.quote}"</p>
                <div className="mt-8 border-t border-white/10 pt-5">
                  <p className="font-semibold text-white">{review.name}</p>
                  <p className="text-sm text-[var(--color-soft)]">{review.role}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Reviews
