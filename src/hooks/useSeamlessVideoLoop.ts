import { useEffect, type RefObject } from 'react'

export function useSeamlessVideoLoop(
  videoRef: RefObject<HTMLVideoElement | null>,
  enabled = true,
) {
  useEffect(() => {
    if (!enabled) return

    const video = videoRef.current
    if (!video) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (prefersReducedMotion) {
      video.loop = true
      return
    }

    let rafId: number | null = null
    let opacity = 0
    let fadingOut = false

    const setOpacity = (value: number) => {
      opacity = value
      video.style.opacity = String(value)
    }

    const fadeTo = (target: number, duration: number) => {
      if (rafId !== null) cancelAnimationFrame(rafId)

      const startOpacity = opacity
      const startTime = performance.now()

      const step = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1)
        setOpacity(startOpacity + (target - startOpacity) * progress)

        if (progress < 1) {
          rafId = requestAnimationFrame(step)
        } else {
          rafId = null
        }
      }

      rafId = requestAnimationFrame(step)
    }

    const handleCanPlay = () => {
      void video.play()
      fadeTo(1, 500)
    }

    const handleTimeUpdate = () => {
      if (fadingOut || !Number.isFinite(video.duration)) return

      const remaining = video.duration - video.currentTime
      if (remaining <= 0.55 && remaining > 0) {
        fadingOut = true
        fadeTo(0, 500)
      }
    }

    const handleEnded = () => {
      fadingOut = false
      setOpacity(0)

      window.setTimeout(() => {
        video.currentTime = 0
        void video.play()
        fadeTo(1, 500)
      }, 100)
    }

    setOpacity(0)
    video.addEventListener('canplay', handleCanPlay)
    video.addEventListener('timeupdate', handleTimeUpdate)
    video.addEventListener('ended', handleEnded)

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId)
      video.removeEventListener('canplay', handleCanPlay)
      video.removeEventListener('timeupdate', handleTimeUpdate)
      video.removeEventListener('ended', handleEnded)
    }
  }, [videoRef, enabled])
}