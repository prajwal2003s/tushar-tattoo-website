'use client'

import Image from 'next/image'

export default function AboutSection() {
  return (
    <section id="about" className="py-32 px-6 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-950 to-black"></div>

      {/* Divider line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent"></div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
        {/* Image with premium frame */}
        <div className="flex justify-center animate-fade-in-down">
          <div className="relative">
            {/* Shadow frame effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-amber-900/30 to-transparent blur-2xl -m-4"></div>
            
            {/* Image container */}
            <div className="relative w-80 h-96 border border-gray-700 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-800/50 to-black/50"></div>
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Picsart_23-12-22_13-07-59-281%281%29-p2jXhQ9l4Xu6o9SUXZ3JLRq3nuTD1y.png"
                alt="Tushar - Tattoo Artist"
                width={320}
                height={400}
                className="w-full h-full object-cover relative z-10"
              />
            </div>
          </div>
        </div>

        {/* Content with drop-cap */}
        <div className="animate-fade-in-down" style={{ animationDelay: '0.2s' }}>
          <h2 className="text-5xl md:text-6xl font-black text-white mb-8 tracking-tight">
            Meet
            <br/>
            <span className="text-amber-400">Tushar</span>
          </h2>

          <div className="space-y-6">
            <p className="text-gray-300 text-lg leading-relaxed flex gap-4">
              <span className="text-5xl font-black text-amber-400 leading-none">T</span>
              <span>with years of dedicated mastery, Tushar transforms ink into art. Every design is a statement—a reflection of your identity carved into legacy. Specializing in custom concepts that transcend trends and tell profound stories.</span>
            </p>

            <div className="space-y-5 pt-4 border-t border-gray-800">
              <div className="flex items-start gap-4">
                <div className="w-3 h-3 rounded-full bg-amber-400 mt-2 flex-shrink-0"></div>
                <div>
                  <p className="text-white font-bold mb-1">Artistic Authenticity</p>
                  <p className="text-gray-400 text-sm">Every design is uniquely crafted—no templates, no compromises</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-3 h-3 rounded-full bg-amber-400 mt-2 flex-shrink-0"></div>
                <div>
                  <p className="text-white font-bold mb-1">Medical-Grade Hygiene</p>
                  <p className="text-gray-400 text-sm">Sterilized equipment, certified protocols, your safety is paramount</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-3 h-3 rounded-full bg-amber-400 mt-2 flex-shrink-0"></div>
                <div>
                  <p className="text-white font-bold mb-1">Premium Experience</p>
                  <p className="text-gray-400 text-sm">State-of-the-art studio, professional setup, flawless execution</p>
                </div>
              </div>
            </div>
          </div>

          <a
            href="https://wa.me/919876543210?text=Hi%20Tushar%2C%20I%20want%20to%20discuss%20my%20tattoo%20design"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex mt-10 px-8 py-4 bg-black border-2 border-white text-white font-bold hover:bg-white hover:text-black transition-all duration-300"
          >
            Discuss Your Design
          </a>
        </div>
      </div>
    </section>
  )
}
