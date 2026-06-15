import { motion } from 'framer-motion'
import { Phone, ArrowRight, Users, Briefcase, Snowflake, Check } from 'lucide-react'
import { telLink } from '../../data/business'
import { fadeUp } from '../../utils/motion'

export default function FleetCard({ car }) {
  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -10 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className="group relative flex flex-col overflow-hidden rounded-4xl border border-white/60 bg-white shadow-card"
    >
      {/* Image with zoom on hover */}
      <div className="relative h-60 overflow-hidden sm:h-64">
        <img
          src={car.image}
          alt={`${car.name} — ${car.type} for rent in Pune`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-royal-950/70 via-royal-950/10 to-transparent" />

        <span
          className={`absolute left-4 top-4 rounded-full bg-gradient-to-r ${car.accent} px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-white shadow-lg`}
        >
          {car.type}
        </span>

        <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-white">
          <h3 className="font-display text-2xl font-extrabold drop-shadow">
            {car.name}
          </h3>
          <div className="flex gap-3 text-xs font-semibold">
            <span className="flex items-center gap-1">
              <Users className="h-4 w-4" /> {car.seats}
            </span>
            <span className="flex items-center gap-1">
              <Briefcase className="h-4 w-4" /> {car.luggage}
            </span>
            {car.ac && (
              <span className="flex items-center gap-1">
                <Snowflake className="h-4 w-4" /> AC
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm text-royal-950/60">{car.tagline}</p>

        <div className="mt-4">
          <p className="text-xs font-bold uppercase tracking-wider text-royal-500">
            Perfect For
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {car.perfectFor.map((p) => (
              <span
                key={p}
                className="rounded-full bg-royal-50 px-3 py-1 text-xs font-semibold text-royal-700"
              >
                {p}
              </span>
            ))}
          </div>
        </div>

        <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-royal-950/70">
          {car.features.map((f) => (
            <li key={f} className="flex items-center gap-2">
              <Check className="h-4 w-4 shrink-0 text-royal-600" /> {f}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex gap-3 pt-2">
          <a href="#contact" className="btn-primary flex-1">
            Book Now <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href={telLink}
            aria-label={`Call to book ${car.name}`}
            className="btn-secondary px-4"
          >
            <Phone className="h-4 w-4" />
          </a>
        </div>
      </div>
    </motion.article>
  )
}
