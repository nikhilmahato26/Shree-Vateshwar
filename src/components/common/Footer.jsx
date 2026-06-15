import { Phone, Mail, MapPin } from 'lucide-react'
import { FaWhatsapp, FaInstagram, FaFacebookF } from 'react-icons/fa'
import Logo from './Logo'
import {
  business,
  navLinks,
  telLink,
  mailLink,
  waLink,
} from '../../data/business'
import { services } from '../../data/services'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative overflow-hidden bg-royal-950 text-beige-200">
      <div className="absolute inset-0 bg-hero-grid bg-grid opacity-[0.15]" />
      <div className="container-px relative py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-beige-200/70">
              Premium, reliable and affordable car rental in Pune — airport
              transfers, family trips and outstation travel with professional
              drivers and spotless vehicles.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { icon: FaWhatsapp, href: waLink },
                { icon: FaInstagram, href: '#' },
                { icon: FaFacebookF, href: '#' },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 text-beige-200 transition-colors hover:bg-royal-600 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Explore
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-beige-200/70 transition-colors hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Services
            </h4>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((s) => (
                <li key={s.id}>
                  <a
                    href="#services"
                    className="text-beige-200/70 transition-colors hover:text-white"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Get in Touch
            </h4>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a
                  href={telLink}
                  className="flex items-start gap-3 text-beige-200/70 transition-colors hover:text-white"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-royal-300" />
                  {business.phone}
                </a>
              </li>
              <li>
                <a
                  href={mailLink}
                  className="flex items-start gap-3 break-all text-beige-200/70 transition-colors hover:text-white"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-royal-300" />
                  {business.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-beige-200/70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-royal-300" />
                <span>
                  {business.address.line1}, {business.address.city} -{' '}
                  {business.address.pincode}, {business.address.state}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-beige-200/50 sm:flex-row">
          <p>
            © {year} {business.name}. All rights reserved.
          </p>
          <p>Premium Car Rental in Pune · Aura · Dzire · Ertiga</p>
        </div>
      </div>
    </footer>
  )
}
