'use client'

import Image from 'next/image'
import { Sparkles, Shield, Users, Zap } from 'lucide-react'

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-32 px-6 bg-black relative overflow-hidden">
      {/* Section divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-600/30 to-transparent" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Title */}
        <div className="text-center mb-20">
          <h2 className="text-6xl md:text-7xl font-light text-white mb-4 tracking-tight animate-scroll-reveal">
            The Experience
          </h2>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-yellow-600/50 to-transparent mx-auto" />
        </div>

        {/* Studio Image with Parallax */}
        <div className="relative h-96 md:h-[500px] mb-20 overflow-hidden group">
          {/* Image container */}
          <div className="absolute inset-0 border border-yellow-600/20 group-hover:border-yellow-600/50 transition-all duration-700">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-kBXEzjPUVMUsBfUTbuTPoibziDoid1.png"
              alt="Professional Tattoo Equipment"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>

          {/* Subtle glow effect on hover */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none bg-gradient-to-br from-yellow-600/10 via-transparent to-transparent" />
        </div>

        {/* Experience Features Grid */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Feature 1 */}
          <div className="group animate-scroll-reveal">
            <div className="flex gap-6 mb-4">
              <div className="w-12 h-12 border border-yellow-600/50 group-hover:border-yellow-500 flex items-center justify-center transition-all duration-500">
                <Shield className="w-6 h-6 text-yellow-600 group-hover:text-yellow-500 transition-colors" />
              </div>
              <div>
                <h3 className="text-xl text-white font-light mb-2">Premium Hygiene Standards</h3>
                <p className="text-gray-400 text-sm font-light leading-relaxed">
                  Medical-grade sterilization protocols. Every tool certified and sanitized. Your safety is paramount.
                </p>
              </div>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="group animate-scroll-reveal" style={{ animationDelay: '0.1s' }}>
            <div className="flex gap-6 mb-4">
              <div className="w-12 h-12 border border-yellow-600/50 group-hover:border-yellow-500 flex items-center justify-center transition-all duration-500">
                <Sparkles className="w-6 h-6 text-yellow-600 group-hover:text-yellow-500 transition-colors" />
              </div>
              <div>
                <h3 className="text-xl text-white font-light mb-2">Professional Setup</h3>
                <p className="text-gray-400 text-sm font-light leading-relaxed">
                  State-of-the-art equipment. Premium ink quality. Studio designed for precision and comfort.
                </p>
              </div>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="group animate-scroll-reveal" style={{ animationDelay: '0.2s' }}>
            <div className="flex gap-6 mb-4">
              <div className="w-12 h-12 border border-yellow-600/50 group-hover:border-yellow-500 flex items-center justify-center transition-all duration-500">
                <Users className="w-6 h-6 text-yellow-600 group-hover:text-yellow-500 transition-colors" />
              </div>
              <div>
                <h3 className="text-xl text-white font-light mb-2">Creative Consultation</h3>
                <p className="text-gray-400 text-sm font-light leading-relaxed">
                  One-on-one design sessions. Your vision, our expertise. Collaborative artistry at its finest.
                </p>
              </div>
            </div>
          </div>

          {/* Feature 4 */}
          <div className="group animate-scroll-reveal" style={{ animationDelay: '0.3s' }}>
            <div className="flex gap-6 mb-4">
              <div className="w-12 h-12 border border-yellow-600/50 group-hover:border-yellow-500 flex items-center justify-center transition-all duration-500">
                <Zap className="w-6 h-6 text-yellow-600 group-hover:text-yellow-500 transition-colors" />
              </div>
              <div>
                <h3 className="text-xl text-white font-light mb-2">Comfort-Focused Environment</h3>
                <p className="text-gray-400 text-sm font-light leading-relaxed">
                  Private consultation rooms. Pain management techniques. Your comfort experience matters.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
