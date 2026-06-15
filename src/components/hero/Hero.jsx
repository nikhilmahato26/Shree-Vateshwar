import { motion } from 'framer-motion'
import { Star, ArrowRight, Phone, ShieldCheck } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import BookingForm from './BookingForm'
import { business, telLink, waLink } from '../../data/business'
import { fadeUp, stagger } from '../../utils/motion'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 lg:pt-24"
    >
      {/* Background image + overlays */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=2000&q=80"
          alt="Luxury car on a highway at golden hour"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-beige-100 via-beige-100/90 to-beige-100/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-beige-100 via-transparent to-transparent" />
      </div>

      {/* Decorative blobs */}
      <div className="absolute -left-20 top-1/3 -z-10 h-72 w-72 rounded-full bg-royal-300/30 blur-3xl" />
      <div className="absolute right-1/4 top-10 -z-10 h-64 w-64 rounded-full bg-gold/20 blur-3xl" />

      <div className="container-px grid w-full items-center gap-12 lg:grid-cols-2">
        {/* Left content */}
        <motion.div variants={stagger(0.14)} initial="hidden" animate="show">
          <motion.div variants={fadeUp} className="eyebrow">
            <span className="flex text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" />
              ))}
            </span>
            Trusted Car Rental Service
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-royal-900 sm:text-5xl lg:text-6xl"
          >
            Premium Car Rental
            <br />
            Services In Pune
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-4 font-display text-xl font-bold text-gradient sm:text-2xl"
          >
            {business.name}
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-xl text-base leading-relaxed text-royal-950/70 sm:text-lg"
          >
            Reliable, comfortable and affordable car rental services for airport
            transfers, family trips and outstation travel.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="btn-primary">
              Book Now <ArrowRight className="h-4 w-4" />
            </a>
            <a href={telLink} className="btn-secondary">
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
          </motion.div>

          {/* Trust strip */}
          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-semibold text-royal-900/70"
          >
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-royal-600" /> Verified Drivers
            </span>
            <span className="flex items-center gap-2">
              <Star className="h-5 w-5 fill-gold text-gold" /> 4.9 / 5 Rating
            </span>
            <span className="flex items-center gap-2">
              <Phone className="h-5 w-5 text-royal-600" /> 24/7 Support
            </span>
          </motion.div>
        </motion.div>

        {/* Right — booking form */}
        <div className="lg:pl-6">
          <BookingForm />
        </div>
      </div>
    </section>
  )
}
