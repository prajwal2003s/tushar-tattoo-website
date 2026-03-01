'use client'

import Image from 'next/image'

export default function MasterpiecesSection() {
  const works = [
    {
      id: 1,
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20260204_204509.jpg-sI1y9a2QPOGjF1ezOBRsSkiDlKMad8.jpeg',
      alt: 'Warrior Portrait Tattoo',
      size: 'large',
    },
    {
      id: 2,
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20260127_235233.jpg-AEINPwtUbBe9GHhf0Kt1zHqdDA83v0.jpeg',
      alt: 'Sakura Tree Tattoo',
      size: 'small',
    },
    {
      id: 3,
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20250928_172727.jpg-SeWHnyJnrhAMPuO93YuRowBeHOpX4c.jpeg',
      alt: 'Lion Tattoo',
      size: 'small',
    },
    {
      id: 4,
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20251219_011013.jpg-wfc3vgUzJ4EUJbnx2QOwVNREFoUPdI.jpeg',
      alt: 'Dragon Warrior Tattoo',
      size: 'small',
    },
    {
      id: 5,
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20260129_015609%20%282%29.jpg-X1hYivKImec2QcunvBct9j9vQQ5gAx.jpeg',
      alt: 'Flame Symbol Tattoo',
      size: 'small',
    },
    {
      id: 6,
      image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20251114_231655%20%282%29.jpg-16JBB7Vuh93ZjKEWIvNEweX8VOIKU4.jpeg',
      alt: 'Geometric Deer Celestial Tattoo',
      size: 'small',
    },
  ]

  return (
    <section id="masterpieces" className="py-32 px-6 bg-black relative overflow-hidden">
      {/* Section divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-yellow-600/30 to-transparent" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Subtitle */}
        <div className="text-center mb-8">
          <p className="text-sm uppercase tracking-widest text-yellow-500 font-light animate-fade-up">
            Real Work. Real Clients.
          </p>
        </div>

        {/* Title */}
        <div className="text-center mb-20">
          <h2 className="text-6xl md:text-7xl font-light text-white mb-4 tracking-tight animate-scroll-reveal">
            Portfolio
          </h2>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-yellow-600/50 to-transparent mx-auto" />
        </div>

        {/* Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {/* Large first image - spans 2x2 */}
          <a
            href="https://www.instagram.com/tushar__tattoo__nagpur"
            target="_blank"
            rel="noopener noreferrer"
            className="md:col-span-2 md:row-span-2 group relative overflow-hidden bg-gray-900 aspect-square animate-scroll-reveal block cursor-pointer"
          >
            <Image
              src={works[0].image}
              alt={works[0].alt}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-700"
            />
            {/* Golden border glow on hover */}
            <div className="absolute inset-0 border border-yellow-600/0 group-hover:border-yellow-600/50 transition-all duration-500" />
            {/* Overlay text */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center pointer-events-none">
              <span className="text-white uppercase tracking-widest text-sm font-light">View on Instagram</span>
            </div>
          </a>

          {/* Remaining 5 images in grid */}
          {works.slice(1).map((work, idx) => (
            <a
              key={work.id}
              href="https://www.instagram.com/tushar__tattoo__nagpur"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden bg-gray-900 aspect-square animate-scroll-reveal block cursor-pointer"
              style={{ animationDelay: `${(idx + 1) * 0.1}s` }}
            >
              <Image
                src={work.image}
                alt={work.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              {/* Golden border glow on hover */}
              <div className="absolute inset-0 border border-yellow-600/0 group-hover:border-yellow-600/50 transition-all duration-500" />
              {/* Overlay text */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center pointer-events-none">
                <span className="text-white uppercase tracking-widest text-xs font-light">View on Instagram</span>
              </div>
            </a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="flex justify-center animate-scroll-reveal" style={{ animationDelay: '0.6s' }}>
          <a
            href="https://www.instagram.com/tushar__tattoo__nagpur"
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 bg-black border border-yellow-600/50 text-yellow-500 hover:border-yellow-500 hover:shadow-lg hover:shadow-yellow-600/20 transition-all duration-500 uppercase tracking-widest text-sm font-light"
          >
            See Daily Work
          </a>
        </div>
      </div>
    </section>
  )
}
