'use client'

import Image from 'next/image'
import { Shield, Zap, Sparkles } from 'lucide-react'

export default function TrustSection() {
  const highlights = [
    {
      icon: Shield,
      title: 'Sterilized Equipment',
      description: 'Autoclave sterilization and hospital-grade hygiene standards'
    },
    {
      icon: Zap,
      title: 'Single-Use Needles',
      description: 'Fresh sterile needles for every client, never reused'
    },
    {
      icon: Sparkles,
      title: 'Professional Setup',
      description: 'Clean, modern studio with certified safety protocols'
    }
  ]

  return (
    <section className="relative py-32 px-4 sm:px-6 bg-gradient-to-b from-black via-gray-900/10 to-black overflow-hidden">
      {/* Divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-600/30 to-transparent" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Title */}
        <div className="text-center mb-16 animate-fade-up">
          <h2 
            className="text-5xl md:text-6xl font-light text-white mb-6 text-balance tracking-tight"
            style={{
              fontSize: 'clamp(28px, 6vw, 64px)',
              lineHeight: '1.25'
            }}
          >
            Your Safety Comes First
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
            We maintain the highest hygiene and safety standards in our studio. Your health and well-being are our top priority.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Left: Image */}
          <div className="relative h-80 md:h-96 overflow-hidden border border-yellow-600/20 group animate-scroll-reveal">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20260204_204529.jpg-nTFlmIVeGViVi0B4gcwkzKE1nxw42G.jpeg"
              alt="Professional Tattoo Studio Setup"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 border border-yellow-600/0 group-hover:border-yellow-600/50 transition-all duration-500" />
          </div>

          {/* Right: Highlights */}
          <div className="space-y-8">
            {highlights.map((item, idx) => {
              const Icon = item.icon
              return (
                <div key={idx} className="flex gap-4 animate-fade-up" style={{ animationDelay: `${(idx + 1) * 0.1}s` }}>
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-yellow-600/20 border border-yellow-600/30">
                      <Icon className="h-6 w-6 text-yellow-500" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-light text-white mb-2">{item.title}</h3>
                    <p className="text-gray-400 font-light text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Trust Badge */}
        <div className="text-center mt-20 pt-12 border-t border-yellow-600/10 animate-fade-up">
          <p className="text-yellow-500 font-light text-sm uppercase tracking-widest mb-2">Certified Standards</p>
          <p className="text-gray-300 font-light max-w-xl mx-auto">
            All safety protocols follow international tattoo industry standards with rigorous daily quality checks.
          </p>
        </div>
      </div>
    </section>
  )
}
