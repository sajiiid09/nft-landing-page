import { ChevronRight } from 'lucide-react'
import { motion } from 'motion/react'
import type { NftItem } from '@/data/nftCollection'
import { EASE_FADE_UP } from '@/lib/motion'

type NftCardProps = {
  item: NftItem
  index: number
}

export function NftCard({ item, index }: NftCardProps) {
  return (
    <motion.article
      className="liquid-glass group rounded-[32px] p-[18px] transition-colors hover:bg-white/10"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: EASE_FADE_UP }}
      whileHover={{ y: -4 }}
    >
      <div className="relative overflow-hidden rounded-[24px] pb-[100%]">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={item.videoUrl}
          muted
          autoPlay
          loop
          playsInline
          preload="metadata"
          aria-label={`NFT preview ${item.id}`}
        />
      </div>

      <div className="liquid-glass mt-4 flex items-center justify-between rounded-[20px] px-5 py-4">
        <div>
          <p className="text-[11px] uppercase text-cream/70">Rarity Score:</p>
          <p className="text-base uppercase text-cream">{item.score}</p>
        </div>
        <button
          type="button"
          aria-label={`View ${item.id}`}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#b724ff] to-[#7c3aed] shadow-lg shadow-purple-500/50 transition-transform hover:scale-110"
        >
          <ChevronRight size={20} className="text-white" aria-hidden="true" />
        </button>
      </div>
    </motion.article>
  )
}