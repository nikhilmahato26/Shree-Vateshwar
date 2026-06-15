import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'
import { services } from '../../data/services'
import { fadeUp, stagger, viewport } from '../../utils/motion'

export default function Services() {
  return (
    <section id="services" className="section relative bg-beige-200/60">
      <div className="container-px">
        <SectionHeading
          eyebrow="What We Offer"
          title="Travel Services"
          highlight="Built Around You"
          description="From airport transfers to weekend escapes, we cover every kind of journey with premium comfort and dependable service."
        />

        <motion.div
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service) => {
            const Icon = service.icon
            return (
              <motion.a
                key={service.id}
                href="#contact"
                variants={fadeUp}
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                className="group relative h-72 overflow-hidden rounded-4xl shadow-card"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-royal-950 via-royal-950/50 to-royal-950/10" />

                <div className="relative flex h-full flex-col justify-end p-6 text-white">
                  <span className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-white/15 backdrop-blur-md ring-1 ring-white/20">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="font-display text-xl font-extrabold">
                    {service.title}
                  </h3>
                  <p className="mt-2 max-h-0 overflow-hidden text-sm text-beige-200/85 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
                    {service.description}
                  </p>
                </div>

                <span className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors group-hover:bg-white group-hover:text-royal-700">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </motion.a>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
