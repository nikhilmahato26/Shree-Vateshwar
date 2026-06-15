# Shree Vateshwar Tours and Travells — Premium Car Rental Website

A modern, high-converting, single-page marketing site for **Shree Vateshwar Tours and Travells**, a premium car rental service in Pune. Built to generate **bookings and calls**, with a light beige / white / royal-blue theme, glassmorphism and smooth Framer Motion animations.

## ✨ Highlights

- **Hero** with full-viewport luxury highway backdrop + floating glassmorphism booking form
- **Premium Fleet** showcase (Hyundai Aura, Maruti Dzire, Maruti Ertiga) — the visual centerpiece
- **Services**, **Why Choose Us** (animated counters), **Booking Process**, **Masonry Gallery**
- **Testimonials** auto-slider (Swiper)
- **Contact** with validated booking form (React Hook Form) that hands off to WhatsApp
- **Sticky floating buttons**: WhatsApp · Call · Book Now · Scroll-to-top
- Mobile-first, no horizontal scroll, SEO meta + JSON-LD `AutoRental` schema

## 🛠 Tech Stack

React JS · Vite · Tailwind CSS · Framer Motion · Swiper JS · React Router DOM · React Hook Form · React Icons · Lucide React. **Tailwind utility classes only** — no Bootstrap / MUI / SCSS.

## 🚀 Getting Started

```bash
npm install
npm run dev      # start dev server (http://localhost:5173)
npm run build    # production build
npm run preview  # preview the build
```

## 📁 Structure

```
src/
├── assets/        images · fleet · logos (drop owned vehicle photos here)
├── components/    hero · fleet · services · gallery · testimonials · contact · process · why · common
├── hooks/         useCountUp · useScrollPosition
├── data/          business · fleet · services · gallery · testimonials · whyChooseUs (single source of truth)
├── utils/         motion.js (shared Framer Motion variants)
├── pages/Home.jsx
├── App.jsx
└── main.jsx
```

## 🔧 Customising

- **Business details / phone / email** → `src/data/business.js`
- **Fleet cars & images** → `src/data/fleet.js` (replace Unsplash URLs with photos in `src/assets/fleet/`)
- **Theme colours** → `tailwind.config.js` (`royal`, `beige`, `gold`)

All booking forms open WhatsApp with a pre-filled enquiry — swap `onSubmit` for an API/email service if needed.
