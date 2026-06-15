import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import ContactForm from './ContactForm'
import {
  business,
  telLink,
  mailLink,
  waLink,
} from '../../data/business'
import { fromLeft, fromRight, viewport } from '../../utils/motion'

const contactItems = [
  { icon: Phone, label: 'Call Us', value: business.phone, href: telLink },
  { icon: Mail, label: 'Email Us', value: business.email, href: mailLink },
  {
    icon: MapPin,
    label: 'Visit Us',
    value: `${business.address.line1}, ${business.address.city} - ${business.address.pincode}, ${business.address.state}`,
  },
  { icon: Clock, label: 'Working Hours', value: 'Open 24 / 7 · All days' },
]

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container-px">
        <div className="grid items-stretch gap-8 lg:grid-cols-2">
          {/* Left — info */}
          <motion.div
            variants={fromLeft}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="relative overflow-hidden rounded-4xl bg-royal-950 p-8 text-white sm:p-10"
          >
            <div className="absolute inset-0 bg-hero-grid bg-grid opacity-[0.12]" />
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-royal-600/30 blur-3xl" />

            <div className="relative">
              <span className="eyebrow border-white/30 bg-white/10 text-beige-200">
                Get In Touch
              </span>
              <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
                Ready When <span className="text-gold">You Are</span>
              </h2>
              <p className="mt-3 max-w-md text-beige-200/70">
                Book your premium ride with {business.name} — call, WhatsApp or
                fill the form and we&apos;ll confirm in minutes.
              </p>

              <div className="mt-9 space-y-5">
                {contactItems.map((item) => {
                  const Icon = item.icon
                  const content = (
                    <div className="flex items-start gap-4">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/15">
                        <Icon className="h-5 w-5 text-royal-200" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-beige-200/60">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-white">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  )
                  return item.href ? (
                    <a
                      key={item.label}
                      href={item.href}
                      className="block transition-opacity hover:opacity-80"
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={item.label}>{content}</div>
                  )
                })}
              </div>

              <div className="mt-9 flex flex-wrap gap-3">
                <a href={telLink} className="btn-primary !bg-white !text-royal-800 hover:!bg-beige-200">
                  <Phone className="h-4 w-4" /> Call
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

          {/* Right — form */}
          <motion.div
            variants={fromRight}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="glass rounded-4xl p-8 shadow-card sm:p-10"
          >
            <h3 className="font-display text-2xl font-extrabold text-royal-900">
              Book Your Ride
            </h3>
            <p className="mt-1 text-sm text-royal-950/60">
              Fill in your details and we&apos;ll take it from there.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
