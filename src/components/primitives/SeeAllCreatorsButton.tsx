import { motion } from 'motion/react'
import { EASE_FADE_UP } from '@/lib/motion'

export function SeeAllCreatorsButton() {
  return (
    <motion.button
      type="button"
      className="group text-left"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: EASE_FADE_UP }}
    >
      <div className="flex items-start gap-2 sm:gap-3">
        <span className="font-grotesk text-[32px] leading-none text-cream sm:text-[40px] md:text-[50px] lg:text-[60px]">
          SEE
        </span>
        <div className="flex flex-col font-grotesk leading-none text-cream">
          <span className="text-[20px] sm:text-[24px] md:text-[30px] lg:text-[36px]">
            ALL
          </span>
          <span className="text-[20px] sm:text-[24px] md:text-[30px] lg:text-[36px]">
            CREATORS
          </span>
        </div>
      </div>
      <div className="mt-2 h-[6px] w-full bg-neon transition-all group-hover:h-[8px] sm:h-[8px] md:h-[10px]" />
    </motion.button>
  )
}