import {
  Plane,
  Building2,
  MapPinned,
  Users,
  Briefcase,
  Mountain,
} from 'lucide-react'

export const services = [
  {
    id: 'airport',
    title: 'Airport Pickup & Drop',
    description:
      'On-time airport transfers with flight tracking and meet-and-greet. Never miss a flight again.',
    icon: Plane,
    image:
      'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'local',
    title: 'Local City Rides',
    description:
      'Hourly and point-to-point rides across Pune with clean cars and courteous drivers.',
    icon: Building2,
    image:
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'outstation',
    title: 'Outstation Trips',
    description:
      'Comfortable long-distance travel to Mumbai, Lonavala, Mahabaleshwar, Shirdi and beyond.',
    icon: MapPinned,
    image:
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'family',
    title: 'Family Tours',
    description:
      'Spacious, safe and AC vehicles perfect for memorable family holidays and pilgrimages.',
    icon: Users,
    image:
      'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'corporate',
    title: 'Corporate Travel',
    description:
      'Reliable employee transport, client pickups and monthly corporate packages with billing.',
    icon: Briefcase,
    image:
      'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'weekend',
    title: 'Weekend Getaways',
    description:
      'Escape the city — curated weekend trips to hill stations, forts and resorts near Pune.',
    icon: Mountain,
    image:
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80',
  },
]
