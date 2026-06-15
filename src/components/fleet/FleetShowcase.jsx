import { motion } from 'framer-motion'
import SectionHeading from '../common/SectionHeading'
import FleetCard from './FleetCard'
import { fleet } from '../../data/fleet'
import { stagger, viewport } from '../../utils/motion'

export default function FleetShowcase() {
  return (
    <section id="fleet" className="section relative">
      {/* Soft grid backdrop */}
      <div className="absolute inset-0 -z-10 bg-hero-grid bg-grid opacity-60" />

      <div className="container-px">
        <SectionHeading
          eyebrow="Our Premium Fleet"
          title="Choose Your"
          highlight="Perfect Ride"
          description="Hand-picked, immaculately maintained vehicles for every journey — from quick airport runs to family getaways across Maharashtra."
        />

        <motion.div
          variants={stagger(0.15)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
        >
          {fleet.map((car) => (
            <FleetCard key={car.id} car={car} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
