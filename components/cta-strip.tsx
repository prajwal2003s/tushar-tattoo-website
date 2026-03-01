'use client'

import Image from 'next/image'

export default function CTAStrip() {
  return (
    <section className="relative py-16 sm:py-24 px-4 sm:px-6 bg-gradient-to-b from-black via-gray-900/20 to-black overflow-hidden">
      {/* Divider lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-600/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-600/30 to-transparent" />

      {/* Subtle background glow */}
      <div className="absolute inset-0 bg-gradient-radial from-yellow-600/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto text-center relative z-10">
        {/* Decorative Logo */}
        <div className="flex justify-center mb-6 sm:mb-8 animate-fade-up">
          <div className="w-12 sm:w-16 h-12 sm:h-16 relative">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Picsart_23-12-22_13-07-59-281%281%29-cpJUZZSrzQXWgYj5vQHw4gzQSKaaiB.png"
              alt="Tushar Tattoo Logo"
              width={64}
              height={64}
              className="w-full h-full object-contain filter brightness-110"
            />
          </div>
        </div>

        <h2 
          className="font-light text-white mb-4 sm:mb-6 text-balance animate-fade-up"
          style={{
            animationDelay: '0.1s',
            fontSize: 'clamp(24px, 6vw, 72px)',
            lineHeight: '1.25',
            wordBreak: 'break-word'
          }}
        >
          Your Story Deserves To Be Told
        </h2>

        <p 
          className="text-gray-400 mb-8 sm:mb-12 max-w-2xl mx-auto font-light animate-fade-up px-2 sm:px-0"
          style={{ 
            animationDelay: '0.2s',
            fontSize: 'clamp(14px, 3.5vw, 18px)',
            lineHeight: '1.3'
          }}
        >
          Don't settle for ordinary. Let's create extraordinary ink that captures your essence and stands the test of time.
        </p>

        <a
          href="https://wa.me/919021894450?text=Hi%20Tushar%2C%20I%27m%20ready%20to%20book%20my%20tattoo%20appointment"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block w-full max-w-sm sm:max-w-none px-6 sm:px-12 py-4 sm:py-5 bg-black border border-yellow-600/50 text-yellow-500 text-center hover:border-yellow-500 hover:shadow-2xl hover:shadow-yellow-600/30 transition-all duration-500 uppercase tracking-widest text-xs sm:text-sm font-light animate-fade-up animate-border-glow"
          style={{ animationDelay: '0.3s' }}
        >
          Start Your Tattoo Journey
        </a>
      </div>
    </section>
  )
}
