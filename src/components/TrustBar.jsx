import { motion as Motion } from 'framer-motion'
import { trustItems } from '../data/site'

function TrustBar() {
  return (
    <section className="border-y border-white/10 bg-black/20 px-6 py-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">
        {trustItems.map((item, index) => (
          <Motion.div
            key={item.label}
            className="rounded-3xl border border-white/10 bg-white/[0.03] px-5 py-4"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: index * 0.08 }}
          >
            <p className="text-3xl font-semibold tracking-[-0.05em] text-white">{item.value}</p>
            <p className="mt-2 text-sm uppercase tracking-[0.2em] text-[var(--color-soft)]">
              {item.label}
            </p>
          </Motion.div>
        ))}
      </div>
    </section>
  )
}

export default TrustBar
