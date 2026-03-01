'use client'

import Link from 'next/link'
import Image from 'next/image'

export default function Header() {
  return (
    <header className="fixed top-0 w-full z-40">
      {/* Glass effect navbar */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-xl border-b border-white/5" />
      
      <div className="relative max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-4 group">
          <div className="w-12 h-12 relative">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Picsart_23-12-22_13-07-59-281%281%29-cpJUZZSrzQXWgYj5vQHw4gzQSKaaiB.png"
              alt="Tushar Tattoo Logo"
              width={48}
              height={48}
              className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
            />
          </div>
          <span className="font-light text-sm text-gray-300 hidden sm:inline tracking-wider">TUSHAR TATTOO</span>
        </Link>

        {/* Center Navigation */}
        <nav className="hidden lg:flex items-center gap-12 absolute left-1/2 -translate-x-1/2">
          <a href="#home" className="text-xs text-gray-400 hover:text-gray-200 transition-colors duration-300 uppercase tracking-wider">
            Home
          </a>
          <a href="#masterpieces" className="text-xs text-gray-400 hover:text-gray-200 transition-colors duration-300 uppercase tracking-wider">
            Masterpieces
          </a>
          <a href="#artist" className="text-xs text-gray-400 hover:text-gray-200 transition-colors duration-300 uppercase tracking-wider">
            Artist
          </a>
          <a href="#experience" className="text-xs text-gray-400 hover:text-gray-200 transition-colors duration-300 uppercase tracking-wider">
            Experience
          </a>
        </nav>

        {/* Right: Phone Number */}
        <a
          href="tel:+919021894450"
          className="text-sm text-gray-300 hover:text-yellow-600 transition-colors duration-300 group"
        >
          <span className="hidden sm:inline">+91 9021894450</span>
          <span className="sm:hidden">+91 9021894450</span>
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-600/50 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
        </a>
      </div>
    </header>
  )
}
