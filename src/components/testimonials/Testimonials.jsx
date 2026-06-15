import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import { Star, Quote } from 'lucide-react'
import 'swiper/css'
import 'swiper/css/pagination'
import SectionHeading from '../common/SectionHeading'
import { testimonials } from '../../data/testimonials'

export default function Testimonials() {
  return (
    <section id="testimonials" className="section relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-hero-grid bg-grid opacity-50" />
      <div className="container-px">
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved By"
          highlight="Pune Travellers"
          description="Real stories from families, professionals and travellers who ride with us every day."
        />

        <div className="mt-14">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={28}
            slidesPerView={1}
            loop
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="!pb-14"
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.id} className="h-auto">
                <figure className="glass flex h-full flex-col rounded-4xl p-7 shadow-card">
                  <Quote className="h-9 w-9 text-royal-200" />
                  <div className="mt-3 flex gap-1 text-gold">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-royal-950/75">
                    “{t.text}”
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 border-t border-royal-100 pt-5">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      loading="lazy"
                      className="h-12 w-12 rounded-full object-cover ring-2 ring-royal-100"
                    />
                    <div>
                      <p className="font-display text-sm font-bold text-royal-900">
                        {t.name}
                      </p>
                      <p className="text-xs text-royal-950/55">{t.role}</p>
                    </div>
                  </figcaption>
                </figure>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  )
}
