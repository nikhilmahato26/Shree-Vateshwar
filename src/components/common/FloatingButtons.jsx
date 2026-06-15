import { AnimatePresence, motion } from 'framer-motion'
import { Phone, ArrowUp, CalendarCheck } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { telLink, waLink } from '../../data/business'
import { useScrollPosition } from '../../hooks/useScrollPosition'

const bubble =
  'grid h-12 w-12 place-items-center rounded-full text-white shadow-float transition-transform duration-300 hover:scale-110 active:scale-95'

export default function FloatingButtons() {
  const { scrolled } = useScrollPosition(400)

  const scrollTop = () =>
    window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <div className="fixed bottom-5 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-7 sm:right-6">
      {/* Scroll to top */}
      <AnimatePresence>
        {scrolled && (
          <motion.button
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            onClick={scrollTop}
            aria-label="Scroll to top"
            className={`${bubble} bg-royal-800 hover:bg-royal-900`}
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Book Now */}
      <motion.a
        href="#contact"
        aria-label="Book now"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className={`${bubble} bg-royal-600 hover:bg-royal-700`}
      >
        <CalendarCheck className="h-5 w-5" />
      </motion.a>

      {/* Call */}
      <motion.a
        href={telLink}
        aria-label="Call now"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className={`${bubble} bg-gold hover:brightness-95`}
      >
        <Phone className="h-5 w-5" />
      </motion.a>

      {/* WhatsApp — with attention pulse */}
      <a
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="relative"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/50" />
        <span className={`${bubble} relative bg-[#25D366] hover:brightness-95`}>
          <FaWhatsapp className="h-6 w-6" />
        </span>
      </a>
    </div>
  )
}
