import { useCountUp } from '../../hooks/useCountUp'

export default function StatCounter({ value, suffix = '', decimals = 0, label }) {
  const [display, ref] = useCountUp(value, { decimals })
  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-4xl font-extrabold text-white sm:text-5xl">
        {display}
        <span className="text-gold">{suffix}</span>
      </p>
      <p className="mt-2 text-sm font-medium text-beige-200/70">{label}</p>
    </div>
  )
}
