import { motion } from 'framer-motion'
import SectionHeading from '../common/SectionHeading'
import StatCounter from './StatCounter'
import { whyChooseUs, stats } from '../../data/whyChooseUs'
import { fadeUp, stagger, viewport } from '../../utils/motion'

export default function WhyChooseUs() {
  return (
    <section className="section relative overflow-hidden bg-royal-950 text-white">
      <div className="absolute inset-0 bg-hero-grid bg-grid opacity-[0.12]" />
      <div className="absolute -right-24 top-0 h-80 w-80 rounded-full bg-royal-600/30 blur-3xl" />
      <div className="absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />

      <div className="container-px relative">
        <SectionHeading
          light
          eyebrow="Why Choose Us"
          title="The"
          highlight="Premium Difference"
          description="Thousands of riders across Pune trust us for clean cars, professional drivers and honest pricing — every single trip."
        />

        <motion.div
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {whyChooseUs.map((item) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.id}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="glass-dark rounded-3xl p-6 transition-colors hover:bg-royal-800/50"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-royal-500 to-royal-700 text-white shadow-card">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-beige-200/65">{item.desc}</p>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Animated counters */}
        <div className="mt-16 grid grid-cols-2 gap-8 rounded-4xl border border-white/10 bg-white/5 p-8 backdrop-blur-md sm:p-10 lg:grid-cols-4">
          {stats.map((s) => (
            <StatCounter key={s.id} {...s} />
          ))}
        </div>
      </div>
    </section>
  )
}
