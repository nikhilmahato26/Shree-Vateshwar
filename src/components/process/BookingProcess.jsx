import { motion } from 'framer-motion'
import { Car, ClipboardList, CheckCircle2, Smile, ArrowRight } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'
import { fadeUp, stagger, viewport } from '../../utils/motion'

const steps = [
  { n: '01', title: 'Choose Vehicle', desc: 'Pick the perfect car from our premium fleet.', icon: Car },
  { n: '02', title: 'Share Trip Details', desc: 'Tell us your pickup, destination and travel date.', icon: ClipboardList },
  { n: '03', title: 'Confirm Booking', desc: 'Get instant confirmation over call or WhatsApp.', icon: CheckCircle2 },
  { n: '04', title: 'Enjoy Your Journey', desc: 'Sit back and relax — we handle the rest.', icon: Smile },
]

export default function BookingProcess() {
  return (
    <section className="section">
      <div className="container-px">
        <SectionHeading
          eyebrow="How It Works"
          title="Book In"
          highlight="4 Simple Steps"
          description="A seamless booking experience — from picking your ride to reaching your destination in comfort."
        />

        <motion.div
          variants={stagger(0.14)}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="relative mt-16 grid gap-6 lg:grid-cols-4"
        >
          {/* Connecting line (desktop) */}
          <div className="absolute left-0 right-0 top-12 hidden h-px bg-gradient-to-r from-transparent via-royal-200 to-transparent lg:block" />

          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.n}
                variants={fadeUp}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative grid h-24 w-24 place-items-center rounded-full border border-royal-100 bg-white shadow-card">
                  <Icon className="h-9 w-9 text-royal-700" />
                  <span className="absolute -right-1 -top-1 grid h-8 w-8 place-items-center rounded-full bg-royal-700 text-xs font-bold text-white shadow-lg">
                    {step.n}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-lg font-bold text-royal-900">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-xs text-sm text-royal-950/60">
                  {step.desc}
                </p>

                {/* Arrow between steps (mobile + desktop) */}
                {i < steps.length - 1 && (
                  <ArrowRight className="mx-auto mt-5 h-6 w-6 rotate-90 text-royal-300 lg:hidden" />
                )}
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
