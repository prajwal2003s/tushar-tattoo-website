'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'

export function PageLoader() {
  const [isLoading, setIsLoading] = useState(true)
  const [hasLoaded, setHasLoaded] = useState(false)

  useEffect(() => {
    // Check if user has already loaded the page in this session
    if (sessionStorage.getItem('pageLoaded')) {
      setIsLoading(false)
      return
    }

    // Show loader for 1.5 seconds on first load
    const timer = setTimeout(() => {
      setIsLoading(false)
      sessionStorage.setItem('pageLoaded', 'true')
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  if (!isLoading) return null

  return (
    <div className="fixed inset-0 bg-black z-[9999] flex items-center justify-center animate-fade-out">
      <div className="flex flex-col items-center gap-6">
        {/* Logo */}
        <div className="w-16 h-16 relative animate-pulse">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Picsart_23-12-22_13-07-59-281%281%29-cpJUZZSrzQXWgYj5vQHw4gzQSKaaiB.png"
            alt="Tushar Tattoo"
            width={64}
            height={64}
            className="w-full h-full object-contain filter brightness-110"
          />
        </div>
        
        {/* Loading text */}
        <p className="text-xs text-gray-500 uppercase tracking-widest font-light animate-pulse">
          Loading Your Art
        </p>
      </div>
    </div>
  )
}
