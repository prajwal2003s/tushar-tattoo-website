import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { PageLoader } from '@/components/page-loader'
import { ScrollProgressBar } from '@/components/scroll-progress-bar'
import { CustomCursor } from '@/components/custom-cursor'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export const metadata: Metadata = {
  title: 'Tushar Tattoo – Best Tattoo Studio in Nagpur | Custom Tattoo Artist',
  description: 'Premium tattoo studio in Nagpur offering custom designs, realism, blackwork and professional hygiene. Book via WhatsApp.',
  keywords: ['Tattoo Studio Nagpur', 'Best Tattoo Artist Nagpur', 'Custom Tattoo Nagpur', 'Tattoo Shop Near Me Nagpur', 'Professional Tattoo Artist'],
  generator: 'v0.app',
  authors: [{ name: 'Tushar Tattoo' }],
  creator: 'Tushar Tattoo Studio',
  openGraph: {
    type: 'website',
    url: 'https://tushar-tattoo.com',
    title: 'Tushar Tattoo – Best Tattoo Studio in Nagpur',
    description: 'Premium tattoo studio in Nagpur offering custom designs and professional service.',
    images: [
      {
        url: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20260204_204509.jpg-sI1y9a2QPOGjF1ezOBRsSkiDlKMad8.jpeg',
        width: 1200,
        height: 630,
        alt: 'Tushar Tattoo Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tushar Tattoo – Best Tattoo Studio in Nagpur',
    description: 'Premium tattoo studio in Nagpur offering custom designs and professional service.',
    images: ['https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20260204_204509.jpg-sI1y9a2QPOGjF1ezOBRsSkiDlKMad8.jpeg'],
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        {/* Preload Shivaji Maharaj tattoo design image */}
        <link 
          rel="preload" 
          as="image" 
          href="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-aYFFgK3X07OpgNxu4vJIVZLU70r51l.png" 
        />
        
        {/* Structured data for Local Business */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'Tushar Tattoo',
              image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/20260204_204509.jpg-sI1y9a2QPOGjF1ezOBRsSkiDlKMad8.jpeg',
              description: 'Premium tattoo studio in Nagpur offering custom designs and professional service.',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Nagpur',
                addressRegion: 'Maharashtra',
                addressCountry: 'IN',
              },
              telephone: '+91-9021894450',
              url: 'https://tushar-tattoo.com',
              sameAs: ['https://www.instagram.com/tushar__tattoo__nagpur'],
              priceRange: '$$',
              areaServed: ['Nagpur', 'Wardha', 'Yavatmal'],
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased overflow-x-hidden">
        <PageLoader />
        <ScrollProgressBar />
        <CustomCursor />
        {children}
      </body>
    </html>
  )
}
