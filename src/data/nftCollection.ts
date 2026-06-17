import {
  NFT_VIDEO_1_URL,
  NFT_VIDEO_2_URL,
  NFT_VIDEO_3_URL,
} from '@/lib/assets'

export type NftItem = {
  id: string
  videoUrl: string
  score: string
}

export const NFT_COLLECTION: NftItem[] = [
  { id: 'nft-1', videoUrl: NFT_VIDEO_1_URL, score: '8.7/10' },
  { id: 'nft-2', videoUrl: NFT_VIDEO_2_URL, score: '9/10' },
  { id: 'nft-3', videoUrl: NFT_VIDEO_3_URL, score: '8.2/10' },
]