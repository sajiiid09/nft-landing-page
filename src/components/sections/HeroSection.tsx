import { motion } from 'motion/react'
import { HERO_POSTER_URL, HERO_VIDEO_URL } from '@/lib/assets'
import { EASE_FADE_UP } from '@/lib/motion'
import { CondimentAccent } from '@/components/primitives/CondimentAccent'
import { SocialStack } from '@/components/primitives/SocialStack'
import { VideoBackground } from '@/components/primitives/VideoBackground'
import { Navbar } from '@/components/sections/Navbar'

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden rounded-b-[32px] bg-background"
    >
      <VideoBackground
        src={HERO_VIDEO_URL}
        poster={HERO_POSTER_URL}
        className="absolute inset-0 h-full w-full scale-[1.03] object-cover object-center brightness-[0.88]"
      />

      <div className="star-field pointer-events-none absolute inset-0 z-[1]" />
      <div className="space-vignette pointer-events-none absolute inset-0 z-[1]" />
      <div className="noise-overlay pointer-events-none absolute inset-0 z-[1] opacity-[0.12] mix-blend-overlay" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-background/75 via-transparent to-transparent" />
      <div className="hero-bottom-bridge pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-56" />

      <Navbar />
      <SocialStack variant="hero-desktop" />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1831px] flex-col justify-center px-6 pb-16 pt-32 md:px-10 lg:px-16 lg:pb-28 lg:pt-36">
        <div className="relative max-w-[780px] lg:ml-32">
          <motion.h1
            className="font-grotesk text-[40px] uppercase leading-[1.05] text-cream drop-shadow-[0_4px_40px_rgba(1,8,40,0.85)] sm:text-[60px] md:text-[75px] md:leading-none lg:text-[90px]"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: EASE_FADE_UP }}
          >
            Beyond earth
            <br />
            and ( its ) familiar
            <br />
            boundaries
          </motion.h1>

          <motion.div
            className="absolute -right-4 top-1/2 -translate-y-1/2 sm:right-0 md:-right-10 lg:-right-20"
            initial={{ opacity: 0, rotate: -4, x: 24 }}
            animate={{ opacity: 1, rotate: -1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: EASE_FADE_UP }}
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
    </section>
  )
}