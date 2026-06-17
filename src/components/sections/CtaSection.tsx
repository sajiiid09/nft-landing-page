import { motion } from 'motion/react'
import { CTA_VIDEO_URL } from '@/lib/assets'
import { EASE_FADE_UP } from '@/lib/motion'
import { CondimentAccent } from '@/components/primitives/CondimentAccent'
import { SocialStack } from '@/components/primitives/SocialStack'

export function CtaSection() {
  return (
    <section id="cta" className="section-fade-top relative bg-background">
      <div className="relative w-full">
        <video
          className="block h-auto w-full brightness-[0.92]"
          src={CTA_VIDEO_URL}
          muted
          autoPlay
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/50 via-transparent to-background/30" />
        <div className="space-vignette pointer-events-none absolute inset-0" />

        <div className="absolute inset-0 flex items-center justify-end px-6 py-16 md:px-10 lg:px-16">
          <motion.div
            className="relative max-w-xl text-right lg:pl-[15%] lg:pr-[20%]"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: EASE_FADE_UP }}
          >
            <CondimentAccent className="absolute -left-4 -top-6 text-[17px] sm:text-[28px] md:text-[40px] lg:text-[68px]">
              Go beyond
            </CondimentAccent>

            <h2 className="font-grotesk text-[16px] uppercase leading-[1.15] text-cream drop-shadow-[0_2px_24px_rgba(1,8,40,0.7)] sm:text-[28px] md:text-[40px] lg:text-[60px]">
              <span className="mb-4 block sm:mb-6 md:mb-8 lg:mb-12">
                Join us.
              </span>
              Reveal what&apos;s hidden.
              <br />
              Define what&apos;s next.
              <br />
              Follow the signal.
            </h2>
          </motion.div>
        </div>

        <SocialStack variant="cta" />
      </div>
    </section>
  )
}