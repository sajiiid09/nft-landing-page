import { motion } from 'motion/react'
import { ABOUT_VIDEO_URL } from '@/lib/assets'
import { EASE_FADE_UP } from '@/lib/motion'
import { CondimentAccent } from '@/components/primitives/CondimentAccent'
import { VideoBackground } from '@/components/primitives/VideoBackground'

const DESCRIPTION =
  'A digital object fixed beyond time and place. An exploration of distance, form, and silence in space'

export function AboutSection() {
  return (
    <section
      id="about"
      className="section-fade-top relative min-h-screen overflow-hidden bg-background"
    >
      <VideoBackground
        src={ABOUT_VIDEO_URL}
        className="absolute inset-0 h-full w-full scale-[1.03] object-cover brightness-[0.9]"
      />

      <div className="space-vignette pointer-events-none absolute inset-0 z-[1]" />
      <div className="noise-overlay pointer-events-none absolute inset-0 z-[1] opacity-[0.08] mix-blend-overlay" />

      <div className="relative z-10 mx-auto max-w-[1831px] px-6 py-16 md:px-10 md:py-24 lg:px-16 lg:py-32">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
          <motion.div
            className="relative"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, ease: EASE_FADE_UP }}
          >
            <h2 className="font-grotesk text-[32px] uppercase leading-[1.05] text-cream drop-shadow-[0_2px_24px_rgba(1,8,40,0.6)] sm:text-[40px] md:text-[50px] lg:text-[60px]">
              Hello!
              <br />
              I&apos;m orbis
            </h2>
            <CondimentAccent className="absolute -bottom-2 right-0 -rotate-1 text-[36px] sm:text-[48px] md:text-[56px] lg:text-[68px]">
              Orbis
            </CondimentAccent>
          </motion.div>

          <motion.p
            className="max-w-[266px] text-sm uppercase leading-relaxed text-cream sm:text-base"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE_FADE_UP }}
          >
            {DESCRIPTION}
          </motion.p>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-8 lg:mt-24 lg:flex-row lg:gap-12">
          <div className="flex flex-1 flex-col gap-6">
            <p className="text-sm uppercase leading-relaxed text-cream opacity-10 lg:text-base">
              {DESCRIPTION}
            </p>
            <p className="text-sm uppercase leading-relaxed text-[#010828] lg:text-base lg:text-cream lg:opacity-10">
              {DESCRIPTION}
            </p>
          </div>

          <div className="hidden flex-1 flex-col gap-6 lg:flex">
            <p className="text-sm uppercase leading-relaxed text-cream opacity-10 lg:text-base">
              {DESCRIPTION}
            </p>
            <p className="text-sm uppercase leading-relaxed text-cream opacity-10 lg:text-base">
              {DESCRIPTION}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}