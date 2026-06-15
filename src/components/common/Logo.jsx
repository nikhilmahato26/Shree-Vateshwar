import { Car } from 'lucide-react'

export default function Logo({ light = false, className = '' }) {
  return (
    <a href="#home" className={`group flex items-center gap-3 ${className}`}>
      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-royal-700 text-beige-100 shadow-card transition-transform duration-300 group-hover:scale-105">
        <Car className="h-6 w-6" strokeWidth={2.2} />
      </span>
      <span className="leading-tight">
        <span
          className={`block font-display text-base font-extrabold tracking-tight ${
            light ? 'text-white' : 'text-royal-800'
          }`}
        >
          Shree Vateshwar
        </span>
        <span
          className={`block text-[11px] font-semibold uppercase tracking-[0.22em] ${
            light ? 'text-beige-200/80' : 'text-royal-500'
          }`}
        >
          Tours &amp; Travells
        </span>
      </span>
    </a>
  )
}
