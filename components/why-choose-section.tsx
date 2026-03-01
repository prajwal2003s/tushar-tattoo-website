'use client'

import { Shield, Lightbulb, Zap, Users } from 'lucide-react'

export function WhyChooseSection() {
  const features = [
    {
      icon: Shield,
      title: 'Medical Grade Hygiene',
      description: 'Sterilized equipment, sterile environment, and certified sanitization protocols for your safety.'
    },
    {
      icon: Lightbulb,
      title: 'Custom Designs',
      description: 'Unique artistic concepts tailored to your vision. No generic templates, pure originality.'
    },
    {
      icon: Zap,
      title: 'Professional Setup',
      description: 'State-of-the-art studio with premium equipment, comfortable seating, and flawless execution.'
    },
    {
      icon: Users,
      title: 'Trusted By Nagpur',
      description: 'Hundreds of satisfied clients and a reputation built on quality, reliability, and artistic excellence.'
    }
  ]

  return (
    <section className="py-24 px-6 bg-black relative overflow-hidden">
      {/* Divider line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent"></div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent"></div>

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20 animate-fade-in-down">
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tight">
            Why Choose<br/>
            <span className="bg-gradient-to-r from-amber-400 via-gray-200 to-amber-400 bg-clip-text text-transparent">
              Tushar Tattoo
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Premium artistry meets professional excellence in Nagpur's most trusted tattoo studio
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group p-8 bg-gradient-to-br from-gray-950 to-black border border-gray-800 hover:border-amber-400/50 transition-all duration-500 hover:shadow-lg hover:shadow-amber-400/20 relative overflow-hidden"
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-400/0 to-transparent group-hover:from-amber-400/10 transition-all duration-500"></div>

                <div className="relative z-10">
                  <div className="w-14 h-14 bg-black border border-gray-700 group-hover:border-amber-400 rounded-lg flex items-center justify-center mb-6 transition-all duration-300">
                    <Icon className="w-7 h-7 text-gray-400 group-hover:text-amber-400 transition-colors duration-300" />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 text-lg leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
