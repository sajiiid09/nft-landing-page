import { motion } from 'motion/react'
import { NFT_COLLECTION } from '@/data/nftCollection'
import { EASE_FADE_UP } from '@/lib/motion'
import { CondimentAccent } from '@/components/primitives/CondimentAccent'
import { NftCard } from '@/components/primitives/NftCard'
import { SeeAllCreatorsButton } from '@/components/primitives/SeeAllCreatorsButton'

export function CollectionSection() {
  return (
    <section
      id="gallery"
      className="section-fade-top bg-background py-16 md:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1831px] px-6 md:px-10 lg:px-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: EASE_FADE_UP }}
          >
            <h2 className="font-grotesk text-[32px] uppercase leading-[1.05] text-cream sm:text-[40px] md:text-[50px] lg:text-[60px]">
              Collection of
            </h2>
            <p className="font-grotesk ml-12 text-[32px] uppercase leading-[1.05] text-cream sm:ml-16 sm:text-[40px] md:ml-24 md:text-[50px] lg:ml-32 lg:text-[60px]">
              <CondimentAccent className="text-[32px] sm:text-[40px] md:text-[50px] lg:text-[60px]">
                Space
              </CondimentAccent>{' '}
              objects
            </p>
          </motion.div>

          <SeeAllCreatorsButton />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {NFT_COLLECTION.map((item, index) => (
            <NftCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}