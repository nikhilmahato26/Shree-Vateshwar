import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { MapPin, Navigation, Calendar, Car, Phone, Send } from 'lucide-react'
import { fleet } from '../../data/fleet'
import { business } from '../../data/business'

const fieldBase =
  'w-full rounded-xl border border-royal-100 bg-white/80 py-3 pl-11 pr-3 text-sm text-royal-950 placeholder-royal-400 outline-none transition focus:border-royal-400 focus:ring-2 focus:ring-royal-200'

function Field({ icon: Icon, error, children }) {
  return (
    <div>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-royal-400" />
        {children}
      </div>
      {error && <p className="mt-1 pl-1 text-xs text-red-500">{error.message}</p>}
    </div>
  )
}

export default function BookingForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm()

  const onSubmit = (data) => {
    // Compose an enquiry and hand off to WhatsApp for instant booking.
    const msg = `New Booking Request:%0A• Pickup: ${data.pickup}%0A• Destination: ${data.destination}%0A• Date: ${data.date}%0A• Vehicle: ${data.vehicle}%0A• Phone: ${data.phone}`
    window.open(`https://wa.me/${business.phoneRaw}?text=${msg}`, '_blank')
    reset()
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="animate-float"
    >
      <div className="glass rounded-4xl p-6 shadow-float sm:p-7">
        <div className="mb-5">
          <span className="eyebrow">Instant Booking</span>
          <h3 className="mt-3 font-display text-xl font-extrabold text-royal-900">
            Reserve Your Ride
          </h3>
          <p className="mt-1 text-sm text-royal-950/60">
            Fill in the details — we&apos;ll confirm within minutes.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5">
          <Field icon={MapPin} error={errors.pickup}>
            <input
              className={fieldBase}
              placeholder="Pickup Location"
              {...register('pickup', { required: 'Pickup location is required' })}
            />
          </Field>

          <Field icon={Navigation} error={errors.destination}>
            <input
              className={fieldBase}
              placeholder="Destination"
              {...register('destination', { required: 'Destination is required' })}
            />
          </Field>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <Field icon={Calendar} error={errors.date}>
              <input
                type="date"
                className={fieldBase}
                {...register('date', { required: 'Travel date is required' })}
              />
            </Field>

            <Field icon={Car} error={errors.vehicle}>
              <select
                className={`${fieldBase} appearance-none`}
                defaultValue=""
                {...register('vehicle', { required: 'Please select a vehicle' })}
              >
                <option value="" disabled>
                  Select Vehicle
                </option>
                {fleet.map((f) => (
                  <option key={f.id} value={f.name}>
                    {f.name}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <Field icon={Phone} error={errors.phone}>
            <input
              type="tel"
              className={fieldBase}
              placeholder="Phone Number"
              {...register('phone', {
                required: 'Phone number is required',
                pattern: {
                  value: /^[0-9+\s-]{10,15}$/,
                  message: 'Enter a valid phone number',
                },
              })}
            />
          </Field>

          <button type="submit" className="btn-primary w-full !py-4 text-base">
            <Send className="h-4 w-4" /> Book Now
          </button>

          {isSubmitSuccessful && (
            <p className="text-center text-xs font-medium text-green-600">
              Opening WhatsApp to confirm your booking…
            </p>
          )}
        </form>
      </div>
    </motion.div>
  )
}
