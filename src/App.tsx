import { TextureOverlay } from '@/components/layout/TextureOverlay'
import { AboutSection } from '@/components/sections/AboutSection'
import { CollectionSection } from '@/components/sections/CollectionSection'
import { CtaSection } from '@/components/sections/CtaSection'
import { HeroSection } from '@/components/sections/HeroSection'

export default function App() {
  return (
    <>
      <main className="min-h-screen bg-background">
        <HeroSection />
        <AboutSection />
        <CollectionSection />
        <CtaSection />
      </main>
      <TextureOverlay />
    </>
  )
}