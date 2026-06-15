import { motion } from 'framer-motion'
import { Phone, ArrowRight } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { telLink, waLink } from '../../data/business'
import { scaleIn, viewport } from '../../utils/motion'

export default function CtaBanner() {
  return (
    <section className="container-px py-6">
      <motion.div
        variants={scaleIn}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="relative overflow-hidden rounded-4xl bg-gradient-to-r from-royal-800 via-royal-700 to-royal-600 p-8 text-center text-white shadow-float sm:p-12"
      >
        <div className="absolute inset-0 bg-hero-grid bg-grid opacity-20" />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="font-display text-2xl font-extrabold leading-tight sm:text-3xl lg:text-4xl">
            Your Premium Ride Is Just One Call Away
          </h2>
          <p className="mt-3 text-beige-200/85">
            Airport transfers, outstation trips or a weekend getaway — book now
            and travel in comfort.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href="#contact" className="btn-primary !bg-white !text-royal-800 hover:!bg-beige-200">
              Book Now <ArrowRight className="h-4 w-4" />
            </a>
            <a href={telLink} className="btn-secondary !border-white/40 !bg-white/10 !text-white hover:!bg-white/20">
              <Phone className="h-4 w-4" /> Call Now
            </a>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <FaWhatsapp className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
