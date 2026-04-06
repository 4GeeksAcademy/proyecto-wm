import { useState } from 'react'
import { Menu, PhoneCall, X } from 'lucide-react'
import { motion as Motion } from 'framer-motion'
import { business, navLinks } from '../data/site'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Motion.header
      className="sticky top-0 z-50 border-b border-white/10 bg-[rgba(7,11,17,0.78)] backdrop-blur-xl"
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-5 py-4 lg:px-8">
        <a href="#hero" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 shadow-[0_0_40px_rgba(217,164,65,0.16)]">
            <span className="text-sm font-semibold tracking-[0.08em] text-[var(--color-accent)]">
              C&C
            </span>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white">
              {business.name}
            </p>
            <p className="text-xs text-[var(--color-muted)]">Taller mecanico en Villaverde</p>
          </div>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[var(--color-muted)] transition hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href={business.phoneHref} className="btn-secondary hidden md:inline-flex">
            <PhoneCall size={16} />
            {business.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={() => setIsOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white lg:hidden"
            aria-label="Abrir menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {isOpen ? (
        <div className="border-t border-white/10 px-5 pb-5 pt-4 lg:hidden">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-[var(--color-muted)] transition hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a href={business.phoneHref} className="btn-secondary mt-2 justify-center">
              Llamar al taller
            </a>
          </nav>
        </div>
      ) : null}
    </Motion.header>
  )
}

export default Navbar
