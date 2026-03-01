'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Instagram, MessageCircle, MapPin } from 'lucide-react'

export default function LuxuryFooter() {
  return (
    <footer className="relative bg-black border-t border-yellow-600/20">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-yellow-600/5 to-black/50 pointer-events-none" />

      <div className="relative z-10">
        {/* Main footer content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
          {/* Top row: Logo & Contact */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-0 mb-12 sm:mb-16 pb-12 sm:pb-16 border-b border-yellow-600/10">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 sm:gap-4 group">
              <div className="w-10 sm:w-12 h-10 sm:h-12 relative flex-shrink-0">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Picsart_23-12-22_13-07-59-281%281%29-cpJUZZSrzQXWgYj5vQHw4gzQSKaaiB.png"
                  alt="Tushar Tattoo Logo"
                  width={48}
                  height={48}
                  className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500 filter brightness-100"
                />
              </div>
              <span className="font-light text-xs sm:text-sm text-gray-300 uppercase tracking-wider">Tushar Tattoo</span>
            </Link>

            {/* Contact Info */}
            <a
              href="tel:+919021894450"
              className="flex items-center gap-2 sm:gap-3 text-gray-300 hover:text-yellow-500 transition-colors duration-300 group"
            >
              <span className="text-xs sm:text-sm font-light tracking-wide">+91 9021894450</span>
              <div className="w-6 sm:w-8 h-6 sm:h-8 border border-yellow-600/30 group-hover:border-yellow-500 flex items-center justify-center transition-all duration-500 flex-shrink-0">
                <span className="text-xs text-yellow-600 group-hover:text-yellow-500">→</span>
              </div>
            </a>
          </div>

          {/* Bottom row: Social Links */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8">
            <a
              href="https://www.instagram.com/tushar__tattoo__nagpur"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-400 hover:text-yellow-500 transition-colors duration-300 group"
            >
              <Instagram className="w-4 sm:w-5 h-4 sm:h-5 flex-shrink-0" />
              <span className="text-xs uppercase tracking-widest font-light">Instagram</span>
              <div className="w-0 h-px bg-yellow-600 group-hover:w-4 sm:group-hover:w-6 transition-all duration-500" />
            </a>

            <div className="w-px h-8 sm:h-12 bg-gradient-to-b from-transparent via-yellow-600/20 to-transparent" />

            <a
              href="https://wa.me/919021894450"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-400 hover:text-yellow-500 transition-colors duration-300 group"
            >
              <MessageCircle className="w-4 sm:w-5 h-4 sm:h-5 flex-shrink-0" />
              <span className="text-xs uppercase tracking-widest font-light">WhatsApp</span>
              <div className="w-0 h-px bg-yellow-600 group-hover:w-4 sm:group-hover:w-6 transition-all duration-500" />
            </a>

            <div className="w-px h-8 sm:h-12 bg-gradient-to-b from-transparent via-yellow-600/20 to-transparent" />

            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Tushar+Tattoo+Nagpur"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-400 hover:text-yellow-500 transition-colors duration-300 group"
            >
              <MapPin className="w-4 sm:w-5 h-4 sm:h-5 flex-shrink-0" />
              <span className="text-xs uppercase tracking-widest font-light">Location</span>
              <div className="w-0 h-px bg-yellow-600 group-hover:w-4 sm:group-hover:w-6 transition-all duration-500" />
            </a>
          </div>
        </div>

        {/* Copyright section */}
        <div className="border-t border-yellow-600/10 py-6 sm:py-8 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-2 sm:gap-4 text-center sm:text-left">
            <p className="text-xs text-gray-500 font-light tracking-wide">
              © 2024 Tushar Tattoo Studio. All rights reserved.
            </p>
            <p className="text-xs text-gray-500 font-light tracking-wide">
              Premium Tattoo Art — Nagpur
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
