import Header from '@/components/header'
import HeroSection from '@/components/hero-section'
import MasterpiecesSection from '@/components/masterpieces-section'
import TrustSection from '@/components/trust-section'
import ReviewsSection from '@/components/reviews-section'
import ArtistSection from '@/components/artist-section'
import ExperienceSection from '@/components/experience-section'
import CTAStrip from '@/components/cta-strip'
import LuxuryFooter from '@/components/luxury-footer'
import { FloatingButtons } from '@/components/floating-buttons'

export default function Home() {
  return (
    <main className="w-full bg-black text-white">
      <Header />
      <HeroSection />
      <MasterpiecesSection />
      <TrustSection />
      <ReviewsSection />
      <ArtistSection />
      <ExperienceSection />
      <CTAStrip />
      <LuxuryFooter />
      <FloatingButtons />
    </main>
  )
}
