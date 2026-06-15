import { motion } from 'framer-motion'
import { fadeUp, stagger, viewport } from '../../utils/motion'

/**
 * Consistent, animated section header used across the page.
 */
export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'center',
  light = false,
}) {
  const isCenter = align === 'center'
  return (
    <motion.div
      variants={stagger(0.12)}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      className={`max-w-2xl ${isCenter ? 'mx-auto text-center' : 'text-left'}`}
    >
      {eyebrow && (
        <motion.span
          variants={fadeUp}
          className={`eyebrow ${
            light ? 'border-white/30 bg-white/10 text-beige-200' : ''
          }`}
        >
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        variants={fadeUp}
        className={`mt-5 font-display text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-[2.75rem] ${
          light ? 'text-white' : 'text-royal-900'
        }`}
      >
        {title} {highlight && <span className="text-gradient">{highlight}</span>}
      </motion.h2>
      {description && (
        <motion.p
          variants={fadeUp}
          className={`mt-5 text-base leading-relaxed sm:text-lg ${
            light ? 'text-beige-200/80' : 'text-royal-950/60'
          }`}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  )
}
