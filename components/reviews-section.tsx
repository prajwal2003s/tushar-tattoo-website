'use client'

import { Star } from 'lucide-react'

export default function ReviewsSection() {
  const testimonials = [
    {
      name: 'Rajesh K.',
      text: 'Tushar brought my vision to life with incredible precision. The detail and care he puts into every tattoo is unmatched. Highly recommended!',
      rating: 5
    },
    {
      name: 'Priya M.',
      text: 'Professional, hygienic, and talented. Had an amazing experience from consultation to final result. Best decision for my first tattoo.',
      rating: 5
    },
    {
      name: 'Aditya S.',
      text: 'The craftsmanship is exceptional. Tushar takes time to understand your vision and delivers pure artistry. Worth every rupee.',
      rating: 5
    }
  ]

  return (
    <section className="relative py-32 px-4 sm:px-6 bg-black overflow-hidden">
      {/* Divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-600/30 to-transparent" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          {/* Rating Badge */}
          <div className="flex items-center justify-center gap-2 mb-8 animate-fade-up">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
              ))}
            </div>
            <span className="text-2xl font-light text-white">4.9 Rating</span>
          </div>

          <h2 
            className="text-5xl md:text-6xl font-light text-white mb-4 text-balance tracking-tight animate-fade-up"
            style={{
              fontSize: 'clamp(28px, 6vw, 64px)',
              lineHeight: '1.25',
              animationDelay: '0.1s'
            }}
          >
            Trusted by Hundreds
          </h2>
          <p className="text-gray-400 font-light text-lg max-w-2xl mx-auto animate-fade-up" style={{ animationDelay: '0.2s' }}>
            Real feedback from real clients who trusted us with their stories
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="p-8 border border-yellow-600/20 hover:border-yellow-600/50 bg-gradient-to-br from-gray-900/50 to-black transition-all duration-500 animate-fade-up"
              style={{ animationDelay: `${(idx + 1) * 0.1}s` }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-300 font-light text-sm leading-relaxed mb-6 italic">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              {/* Name */}
              <p className="text-white font-light text-sm">
                {testimonial.name}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16 animate-fade-up" style={{ animationDelay: '0.5s' }}>
          <a
            href="https://www.instagram.com/tushar__tattoo__nagpur"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 border border-yellow-600/50 text-yellow-500 hover:border-yellow-500 hover:shadow-lg hover:shadow-yellow-600/20 transition-all duration-500 uppercase tracking-widest text-sm font-light"
          >
            See More Reviews on Instagram
          </a>
        </div>
      </div>
    </section>
  )
}
