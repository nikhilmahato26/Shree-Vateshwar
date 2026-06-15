import { motion } from 'framer-motion'
import Hero from '../components/hero/Hero'
import FleetShowcase from '../components/fleet/FleetShowcase'
import Services from '../components/services/Services'
import WhyChooseUs from '../components/why/WhyChooseUs'
import BookingProcess from '../components/process/BookingProcess'
import Gallery from '../components/gallery/Gallery'
import Testimonials from '../components/testimonials/Testimonials'
import Contact from '../components/contact/Contact'
import CtaBanner from '../components/common/CtaBanner'

export default function Home() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Hero />
      <FleetShowcase />
      <Services />
      <WhyChooseUs />
      <BookingProcess />
      <CtaBanner />
      <Gallery />
      <Testimonials />
      <Contact />
    </motion.main>
  )
}
