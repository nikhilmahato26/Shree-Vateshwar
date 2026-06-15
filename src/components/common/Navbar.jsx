import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import Logo from './Logo'
import { navLinks, telLink, business } from '../../data/business'
import { useScrollPosition } from '../../hooks/useScrollPosition'

export default function Navbar() {
  const { scrolled } = useScrollPosition(40)
  const [open, setOpen] = useState(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/40 bg-beige-100/80 py-3 shadow-[0_4px_30px_rgba(30,58,138,0.08)] backdrop-blur-xl'
          : 'py-5'
      }`}
    >
      <nav className="container-px flex items-center justify-between">
        <Logo />

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-4 py-2 text-sm font-semibold text-royal-900/70 transition-colors hover:bg-white/70 hover:text-royal-700"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <a href={telLink} className="btn-secondary">
            <Phone className="h-4 w-4" /> {business.phone}
          </a>
          <a href="#contact" className="btn-primary">
            Book Now
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="grid h-11 w-11 place-items-center rounded-xl border border-royal-200 bg-white/70 text-royal-700 lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden lg:hidden"
          >
            <div className="container-px mt-3">
              <div className="glass rounded-3xl p-4 shadow-card">
                <ul className="flex flex-col">
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className="block rounded-xl px-4 py-3 text-sm font-semibold text-royal-900/80 transition-colors hover:bg-royal-50 hover:text-royal-700"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <a href={telLink} className="btn-secondary">
                    <Phone className="h-4 w-4" /> Call
                  </a>
                  <a
                    href="#contact"
                    onClick={() => setOpen(false)}
                    className="btn-primary"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
