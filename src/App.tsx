import { AboutSection } from '@/components/sections/AboutSection'
import { CollectionSection } from '@/components/sections/CollectionSection'
import { CtaSection } from '@/components/sections/CtaSection'
import { Footer } from '@/components/sections/Footer'
import { HeroSection } from '@/components/sections/HeroSection'

export default function App() {
  return (
    <main className="ambient-space min-h-screen bg-background">
      <HeroSection />
      <AboutSection />
      <CollectionSection />
      <CtaSection />
      <Footer />
    </main>
  )
}