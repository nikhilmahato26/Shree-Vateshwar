import { useForm } from 'react-hook-form'
import { User, Phone, Car, Calendar, MessageSquare, Send } from 'lucide-react'
import { fleet } from '../../data/fleet'
import { business } from '../../data/business'

const base =
  'w-full rounded-xl border border-royal-100 bg-beige-50 py-3 pl-11 pr-3 text-sm text-royal-950 placeholder-royal-400 outline-none transition focus:border-royal-400 focus:ring-2 focus:ring-royal-200'

function Field({ icon: Icon, error, children }) {
  return (
    <div>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-royal-400" />
        {children}
      </div>
      {error && <p className="mt-1 pl-1 text-xs text-red-500">{error.message}</p>}
    </div>
  )
}

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  const onSubmit = (data) => {
    const msg = `New Enquiry:%0A• Name: ${data.name}%0A• Phone: ${data.phone}%0A• Vehicle: ${data.vehicle}%0A• Date: ${data.date}%0A• Message: ${data.message || '—'}`
    window.open(`https://wa.me/${business.phoneRaw}?text=${msg}`, '_blank')
    reset()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5">
      <Field icon={User} error={errors.name}>
        <input
          className={base}
          placeholder="Your Name"
          {...register('name', { required: 'Name is required' })}
        />
      </Field>

      <Field icon={Phone} error={errors.phone}>
        <input
          type="tel"
          className={base}
          placeholder="Phone Number"
          {...register('phone', {
            required: 'Phone number is required',
            pattern: { value: /^[0-9+\s-]{10,15}$/, message: 'Enter a valid phone number' },
          })}
        />
      </Field>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <Field icon={Car} error={errors.vehicle}>
          <select
            className={`${base} appearance-none`}
            defaultValue=""
            {...register('vehicle', { required: 'Select a vehicle' })}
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

        <Field icon={Calendar} error={errors.date}>
          <input
            type="date"
            className={base}
            {...register('date', { required: 'Travel date is required' })}
          />
        </Field>
      </div>

      <Field icon={MessageSquare} error={errors.message}>
        <textarea
          rows={4}
          className={`${base} resize-none pt-3`}
          placeholder="Message (optional)"
          {...register('message')}
        />
      </Field>

      <button type="submit" className="btn-primary w-full !py-4 text-base">
        <Send className="h-4 w-4" /> Book Now
      </button>
    </form>
  )
}
