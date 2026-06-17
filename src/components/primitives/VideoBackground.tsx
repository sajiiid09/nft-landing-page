import { useRef, type ReactNode } from 'react'
import { useSeamlessVideoLoop } from '@/hooks/useSeamlessVideoLoop'

type VideoBackgroundProps = {
  src: string
  poster?: string
  seamless?: boolean
  className?: string
  children?: ReactNode
}

export function VideoBackground({
  src,
  poster,
  seamless = true,
  className = 'absolute inset-0 h-full w-full object-cover',
  children,
}: VideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  useSeamlessVideoLoop(videoRef, seamless)

  return (
    <>
      <video
        ref={videoRef}
        className={className}
        src={src}
        poster={poster}
        muted
        autoPlay
        playsInline
        preload="auto"
        loop={!seamless}
        tabIndex={-1}
        aria-hidden="true"
      />
      {children}
    </>
  )
}