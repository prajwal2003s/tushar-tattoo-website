'use client'

import { useEffect, useState } from 'react'
import { Instagram, MessageCircle } from 'lucide-react'

export function FloatingButtons() {
  const [scrollY, setScrollY] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
      setIsVisible(window.scrollY > 100)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const instagramUrl = 'https://www.instagram.com/tushar__tattoo__nagpur'
  const whatsappUrl = 'https://wa.me/919021894450?text=Hi%20Tushar%2C%20I%20want%20to%20book%20a%20tattoo%20appointment'

  return (
    <>
      {/* Floating Instagram Button */}
      <div
        className="fixed right-3 sm:right-6 bottom-40 sm:bottom-32 z-40 transition-all duration-300"
        style={{
          opacity: isVisible ? 1 : 0.5,
          transform: `translateY(${Math.min(scrollY * 0.15, 40)}px) scale(${isVisible ? 1 : 0.8})`,
          pointerEvents: isVisible ? 'auto' : 'none',
        }}
      >
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-12 sm:w-14 h-12 sm:h-14 bg-black border border-yellow-600/50 shadow-xl hover:border-yellow-500 hover:shadow-2xl hover:shadow-yellow-600/40 transition-all duration-500 group"
          aria-label="Follow on Instagram"
        >
          <Instagram className="w-5 sm:w-6 h-5 sm:h-6 text-gray-300 group-hover:text-yellow-400 transition-colors duration-300" />
          <span className="absolute -top-11 left-1/2 -translate-x-1/2 whitespace-nowrap bg-black border border-yellow-600/30 text-gray-200 text-xs px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            View Reels
          </span>
        </a>
      </div>

      {/* Sticky WhatsApp Button */}
      <div 
        className="fixed right-3 sm:right-6 bottom-3 sm:bottom-6 z-50 transition-all duration-300"
        style={{
          opacity: isVisible ? 1 : 0.7,
          transform: `scale(${isVisible ? 1 : 0.9})`,
          pointerEvents: isVisible ? 'auto' : 'auto',
        }}
      >
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-3 sm:px-5 py-2 sm:py-3 bg-black border border-yellow-600/50 text-yellow-500 text-xs sm:text-sm font-light shadow-xl hover:border-yellow-500 hover:shadow-2xl hover:shadow-yellow-600/40 transition-all duration-500 group uppercase tracking-wider"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-4 sm:w-5 h-4 sm:h-5" />
          <span className="hidden sm:inline">Tap To Book</span>
          <span className="sm:hidden">Book</span>
        </a>
      </div>
    </>
  )
}
