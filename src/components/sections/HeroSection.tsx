import { motion } from 'motion/react'
import { HERO_POSTER_URL, HERO_VIDEO_URL } from '@/lib/assets'
import { EASE_FADE_UP } from '@/lib/motion'
import { CondimentAccent } from '@/components/primitives/CondimentAccent'
import { SocialStack } from '@/components/primitives/SocialStack'
import { VideoBackground } from '@/components/primitives/VideoBackground'
import { HeroHeader } from '@/components/sections/HeroHeader'

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden rounded-b-[32px] bg-background"
    >
      <VideoBackground src={HERO_VIDEO_URL} poster={HERO_POSTER_URL} />

      <div className="star-field pointer-events-none absolute inset-0 z-[1]" />
      <div className="space-vignette pointer-events-none absolute inset-0 z-[1]" />
      <div className="hero-bottom-bridge pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-48" />

      <div className="relative z-10 flex min-h-screen flex-col">
        <HeroHeader />
        <SocialStack variant="hero-desktop" />

        <div className="mx-auto flex w-full max-w-[1831px] flex-1 flex-col justify-center px-6 pb-16 pt-8 md:px-10 lg:px-16 lg:pb-24">
          <div className="relative max-w-[780px] lg:ml-32">
            <motion.h1
              className="font-grotesk text-[40px] uppercase leading-[1.05] text-cream sm:text-[60px] md:text-[75px] md:leading-none lg:text-[90px]"
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: EASE_FADE_UP }}
            >
              Beyond earth
              <br />
              and ( its ) familiar
              <br />
              boundaries
            </motion.h1>

            <motion.div
              className="absolute -right-2 top-1/2 -translate-y-1/2 sm:right-0 md:-right-8 lg:-right-16"
              initial={{ opacity: 0, rotate: -4, x: 20 }}
              animate={{ opacity: 1, rotate: -1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: EASE_FADE_UP }}
            >
              <CondimentAccent className="text-[24px] sm:text-[32px] md:text-[40px] lg:text-[48px]">
                Nft collection
              </CondimentAccent>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: EASE_FADE_UP }}
          >
            <SocialStack variant="hero-mobile" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}