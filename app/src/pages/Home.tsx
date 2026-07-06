import { useLenis } from '../hooks/useLenis'
import Navbar from '../sections/Navbar'
import HeroSection from '../sections/HeroSection'
import Partners from '../sections/Partners'
import HowItWorks from '../sections/HowItWorks'
import CreatorShowcase from '../sections/CreatorShowcase'
import Features from '../sections/Features'
import SocialFeedPreview from '../sections/SocialFeedPreview'
import Pricing from '../sections/Pricing'
import CTABanner from '../sections/CTABanner'
import Footer from '../sections/Footer'

export default function Home() {
  useLenis()

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f6f7fa' }}>
      <Navbar />
      <HeroSection />
      <Partners />
      <HowItWorks />
      <CreatorShowcase />
      <Features />
      <SocialFeedPreview />
      <Pricing />
      <CTABanner />
      <Footer />
    </div>
  )
}
