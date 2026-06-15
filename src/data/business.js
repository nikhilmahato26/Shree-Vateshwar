// Central business information — single source of truth used across the site.
export const business = {
  name: 'Shree Vateshwar Tours and Travells',
  shortName: 'Shree Vateshwar',
  tagline: 'Premium Car Rental Services In Pune',
  phone: '+91 9881401288',
  phoneRaw: '919881401288', // for tel: and wa.me links
  email: 'shreevateshwartours8617@gmail.com',
  address: {
    line1: 'New Sangavi',
    city: 'Pune',
    pincode: '411027',
    state: 'Maharashtra',
    country: 'India',
  },
  whatsappMessage:
    "Hello Shree Vateshwar Tours, I'd like to book a car. Please share availability and pricing.",
}

export const telLink = `tel:${business.phoneRaw}`
export const waLink = `https://wa.me/${business.phoneRaw}?text=${encodeURIComponent(
  business.whatsappMessage,
)}`
export const mailLink = `mailto:${business.email}`

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Fleet', href: '#fleet' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]
