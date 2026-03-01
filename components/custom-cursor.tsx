'use client'

import { useEffect, useState } from 'react'

export function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    // Check if mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)

    // Only show cursor on desktop
    if (isMobile) return

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
      setIsVisible(true)
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
    }

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('resize', checkMobile)
    }
  }, [isMobile])

  if (isMobile || !isVisible) return null

  return (
    <>
      {/* Inner dot */}
      <div
        className="pointer-events-none fixed w-2 h-2 bg-yellow-500 rounded-full z-[10000] transition-all duration-75 mix-blend-screen"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: 'translate(-50%, -50%)',
          opacity: 0.8,
        }}
      />
      
      {/* Outer ring */}
      <div
        className="pointer-events-none fixed w-8 h-8 border border-yellow-500/60 rounded-full z-[10000] transition-all duration-100 mix-blend-screen"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: 'translate(-50%, -50%)',
          opacity: 0.4,
          boxShadow: '0 0 10px rgba(234, 179, 8, 0.3)',
        }}
      />
    </>
  )
}
