import { motion } from 'framer-motion'
import SectionHeading from '../common/SectionHeading'
import { gallery } from '../../data/gallery'
import { scaleIn, stagger, viewport } from '../../utils/motion'

export default function Gallery() {
  return (
    <section id="gallery" className="section bg-beige-200/60">
      <div className="container-px">
        <SectionHeading
          eyebrow="Gallery"
          title="Moments On"
          highlight="The Road"
          description="Luxury cars, airport transfers, family trips and unforgettable road journeys — a glimpse of the Shree Vateshwar experience."
        />

        <motion.div
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-4 sm:auto-rows-[200px] lg:grid-cols-4"
        >
          {gallery.map((item) => (
            <motion.figure
              key={item.id}
              variants={scaleIn}
              className={`group relative overflow-hidden rounded-3xl shadow-card ${item.span}`}
            >
              <img
                src={item.src}
                alt={item.category}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-royal-950/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <figcaption className="absolute bottom-4 left-4 translate-y-3 text-sm font-bold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {item.category}
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
