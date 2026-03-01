'use client'

import { useEffect } from 'react'
import { Instagram } from 'lucide-react'

export default function GallerySection() {
  useEffect(() => {
    // Load Instagram embed script
    if ((window as any).instgrm) {
      (window as any).instgrm.Embeds.process()
    } else {
      const script = document.createElement('script')
      script.src = 'https://www.instagram.com/embed.js'
      script.async = true
      document.body.appendChild(script)
    }
  }, [])

  return (
    <section id="portfolio" className="py-32 px-6 bg-black relative overflow-hidden">
      {/* Divider line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-20 animate-fade-in-down">
          <h2 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tight">
            Visual
            <br/>
            <span className="bg-gradient-to-r from-amber-400 via-gray-200 to-amber-400 bg-clip-text text-transparent">
              Proof
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Follow our Instagram for daily updates, latest designs, and client transformations
          </p>
        </div>

        {/* Instagram Feed Embed */}
        <div className="bg-gradient-to-br from-gray-950 to-black border border-gray-800 p-12 min-h-96 flex flex-col items-center justify-center relative overflow-hidden group hover:border-amber-400/30 transition-all duration-500">
          {/* Glow effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-amber-400/0 to-transparent group-hover:from-amber-400/5 transition-all duration-500"></div>

          <div className="text-center mb-8 relative z-10">
            <div className="w-20 h-20 bg-black border border-gray-700 rounded-lg flex items-center justify-center mx-auto mb-6 group-hover:border-amber-400 transition-colors duration-300">
              <Instagram className="w-10 h-10 text-gray-400 group-hover:text-amber-400 transition-colors duration-300" />
            </div>
            <p className="text-gray-400 mb-8 text-lg">
              @tushar__tattoo__nagpur
            </p>
            <a
              href="https://www.instagram.com/tushar__tattoo__nagpur"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-black border-2 border-white text-white font-bold hover:bg-white hover:text-black transition-all duration-300"
            >
              <Instagram className="w-6 h-6" />
              View on Instagram
            </a>
          </div>

          {/* Official Instagram Embed */}
          <div className="w-full flex justify-center mt-8 relative z-10">
            <blockquote 
              className="instagram-media w-full max-w-md"
              data-instgrm-permalink="https://www.instagram.com/tushar__tattoo__nagpur/"
              data-instgrm-version="14"
            ></blockquote>
          </div>
        </div>

        {/* Portfolio Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-20">
          <div className="group bg-gradient-to-br from-gray-950 to-black border border-gray-800 hover:border-amber-400 p-8 text-center transition-all duration-500 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-400/0 to-transparent group-hover:from-amber-400/10 transition-all duration-500"></div>
            <p className="text-4xl font-black text-white mb-2 relative z-10">500+</p>
            <p className="text-gray-400 text-lg relative z-10">Tattoos Created</p>
          </div>
          <div className="group bg-gradient-to-br from-gray-950 to-black border border-gray-800 hover:border-amber-400 p-8 text-center transition-all duration-500 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-400/0 to-transparent group-hover:from-amber-400/10 transition-all duration-500"></div>
            <p className="text-4xl font-black text-amber-400 mb-2 relative z-10">4.9★</p>
            <p className="text-gray-400 text-lg relative z-10">Client Rating</p>
          </div>
          <div className="group bg-gradient-to-br from-gray-950 to-black border border-gray-800 hover:border-amber-400 p-8 text-center transition-all duration-500 relative overflow-hidden md:col-span-1 col-span-2">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-400/0 to-transparent group-hover:from-amber-400/10 transition-all duration-500"></div>
            <p className="text-4xl font-black text-white mb-2 relative z-10">8+</p>
            <p className="text-gray-400 text-lg relative z-10">Years Experience</p>
          </div>
        </div>
      </div>
    </section>
  )
}
