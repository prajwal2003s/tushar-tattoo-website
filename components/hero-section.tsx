'use client'

import Image from 'next/image'

export default function HeroSection() {
  return (
    <section id="home" className="relative w-full h-screen overflow-hidden pt-20">
      {/* Background image with zoom animation */}
      <div className="absolute inset-0">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/file_00000000cd9072099e2f66e4fb0d66b7%20%281%29-YGery8loCwogSwAIBo8giZ9UpPbqHF.png"
          alt="Tushar Tattoo Studio"
          fill
          className="object-cover animate-zoom-slow"
          priority
        />
        {/* Cinematic dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/40" />
      </div>

      {/* Spotlight gradient effect behind heading */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-radial from-yellow-600/15 to-transparent blur-3xl pointer-events-none" />

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center px-4 sm:px-6 text-center">
        {/* Main headline */}
        <h1 
          className="font-light text-white mb-4 sm:mb-6 text-balance tracking-tight animate-fade-up"
          style={{
            fontSize: 'clamp(28px, 8vw, 96px)',
            lineHeight: '1.25',
            wordBreak: 'break-word',
            wordWrap: 'break-word'
          }}
        >
          Ink That
          <br />
          <span className="font-normal text-yellow-500 animate-glow-pulse">Tells Your Story</span>
        </h1>

        {/* Subheading */}
        <p 
          className="text-gray-300 mb-12 sm:mb-16 text-balance font-light tracking-wider animate-fade-up"
          style={{ 
            animationDelay: '0.2s',
            fontSize: 'clamp(16px, 4vw, 24px)',
            lineHeight: '1.3'
          }}
        >
          Premium custom tattoo designs crafted with precision and passion. Your vision deserves legendary execution.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col w-full sm:flex-row gap-4 sm:gap-6 animate-fade-up px-4 sm:px-0 justify-center" style={{ animationDelay: '0.4s' }}>
          <a
            href="https://wa.me/919021894450?text=Hi%20Tushar%2C%20I%20want%20a%20free%20consultation%20for%20my%20tattoo"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 sm:px-12 py-3 sm:py-4 bg-yellow-600/20 border border-yellow-600/50 text-yellow-100 hover:bg-yellow-600/40 hover:border-yellow-500 transition-all duration-500 uppercase tracking-widest text-xs sm:text-sm font-light"
          >
            Get Free Consultation
          </a>
          <a
            href="#masterpieces"
            className="w-full sm:w-auto px-8 sm:px-12 py-3 sm:py-4 bg-black border border-yellow-600/50 text-white hover:border-yellow-500 hover:shadow-lg hover:shadow-yellow-600/20 transition-all duration-500 uppercase tracking-widest text-xs sm:text-sm font-light"
          >
            View Portfolio
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-gray-500 uppercase tracking-widest">Scroll</span>
        <div className="w-6 h-10 border border-gray-600 rounded-full flex items-center justify-center">
          <div className="w-1 h-2 bg-gray-600 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  )
}
