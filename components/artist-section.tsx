'use client'

import Image from 'next/image'

export default function ArtistSection() {
  return (
    <section id="artist" className="py-32 px-6 bg-black relative overflow-hidden">
      {/* Section divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-600/30 to-transparent" />

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
        {/* Left: Artist Portrait */}
        <div className="flex justify-center animate-scroll-reveal">
          <div className="relative w-72 h-96">
            {/* Shadow effect */}
            <div className="absolute -inset-4 bg-gradient-to-br from-yellow-600/10 to-transparent blur-2xl" />
            
            {/* Image container with border */}
            <div className="relative h-full border border-yellow-600/30 overflow-hidden bg-gray-900">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/file_00000000cd9072099e2f66e4fb0d66b7%20%281%29-YGery8loCwogSwAIBo8giZ9UpPbqHF.png"
                alt="Tushar - Tattoo Artist"
                fill
                className="object-cover"
              />
              {/* Subtle overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
          </div>
        </div>

        {/* Right: Artist Info */}
        <div className="animate-scroll-reveal" style={{ animationDelay: '0.2s' }}>
          {/* Heading with serif style */}
          <h2 className="text-6xl md:text-7xl font-light text-white mb-8 leading-tight">
            <span className="text-7xl font-normal text-yellow-500 mr-2">T</span>he Artist
          </h2>

          {/* Gold divider */}
          <div className="w-12 h-px bg-gradient-to-r from-yellow-600 to-transparent mb-8" />

          {/* Main content */}
          <div className="space-y-6 mb-10">
            <p className="text-gray-300 text-lg leading-relaxed font-light">
              Tushar brings over 5 years of dedicated mastery to the art of tattooing. Each design is a collaborative journey—a conversation between artist and client, transforming vision into permanent legacy.
            </p>

            {/* Quote */}
            <blockquote className="border-l-2 border-yellow-600/50 pl-6 py-4 italic text-gray-400 text-xl">
              "Ink is not decoration. It's identity."
            </blockquote>

            {/* Values list */}
            <div className="space-y-4 pt-4">
              <div className="flex gap-4">
                <div className="w-2 h-2 rounded-full bg-yellow-600/60 mt-2 flex-shrink-0" />
                <p className="text-gray-300 font-light">
                  <span className="text-white font-normal">Artistic Authenticity:</span> Custom designs crafted to your story
                </p>
              </div>
              <div className="flex gap-4">
                <div className="w-2 h-2 rounded-full bg-yellow-600/60 mt-2 flex-shrink-0" />
                <p className="text-gray-300 font-light">
                  <span className="text-white font-normal">Medical-Grade Hygiene:</span> Professional sterilization standards
                </p>
              </div>
              <div className="flex gap-4">
                <div className="w-2 h-2 rounded-full bg-yellow-600/60 mt-2 flex-shrink-0" />
                <p className="text-gray-300 font-light">
                  <span className="text-white font-normal">Premium Experience:</span> State-of-the-art studio setup
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <a
            href="https://wa.me/919021894450"
            className="inline-block px-10 py-4 bg-black border border-yellow-600/50 text-yellow-500 hover:border-yellow-500 hover:shadow-lg hover:shadow-yellow-600/20 transition-all duration-500 uppercase tracking-widest text-sm font-light"
          >
            Discuss Your Design
          </a>
        </div>
      </div>
    </section>
  )
}
