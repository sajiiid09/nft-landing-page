import type { ComponentType } from 'react'
import { Mail } from 'lucide-react'
import {
  GithubIcon,
  TwitterIcon,
} from '@/components/primitives/SocialIcons'

type SocialIcon = ComponentType<{ size?: number; className?: string }>

const SOCIAL_ITEMS: { label: string; icon: SocialIcon }[] = [
  { label: 'Email', icon: Mail },
  { label: 'Twitter', icon: TwitterIcon },
  { label: 'Github', icon: GithubIcon },
]

function SocialButton({
  label,
  icon: Icon,
  className,
}: {
  label: string
  icon: SocialIcon
  className: string
}) {
  return (
    <button
      type="button"
      aria-label={label}
      className={className}
    >
      <Icon size={20} aria-hidden="true" />
    </button>
  )
}

type SocialStackProps = {
  variant: 'hero-desktop' | 'hero-mobile' | 'cta'
}

export function SocialStack({ variant }: SocialStackProps) {
  if (variant === 'hero-desktop') {
    return (
      <div className="absolute right-6 top-28 z-20 hidden flex-col gap-3 lg:right-10 lg:top-32 lg:flex xl:right-16">
        {SOCIAL_ITEMS.map((item) => (
          <SocialButton
            key={item.label}
            {...item}
            className="liquid-glass glow-hover flex h-14 w-14 items-center justify-center rounded-[1rem] text-cream transition-colors hover:bg-white/10"
          />
        ))}
      </div>
    )
  }

  if (variant === 'hero-mobile') {
    return (
      <div className="mt-8 flex justify-center gap-3 lg:hidden">
        {SOCIAL_ITEMS.map((item) => (
          <SocialButton
            key={item.label}
            {...item}
            className="liquid-glass glow-hover flex h-14 w-14 items-center justify-center rounded-[1rem] text-cream transition-colors hover:bg-white/10"
          />
        ))}
      </div>
    )
  }

  return (
    <div className="absolute bottom-[12%] left-[8%] z-20 sm:bottom-[16%] lg:bottom-[20%]">
      <div className="liquid-glass flex flex-col overflow-hidden rounded-[0.5rem] sm:rounded-[1rem] lg:rounded-[1.25rem]">
        {SOCIAL_ITEMS.map((item, index) => (
          <SocialButton
            key={item.label}
            {...item}
            className={`flex w-[14vw] items-center justify-center text-cream transition-colors hover:bg-white/10 sm:w-[14.375rem] md:w-[10.78125rem] lg:w-[16.77rem] ${
              index < SOCIAL_ITEMS.length - 1 ? 'border-b border-white/10' : ''
            } h-[12vw] sm:h-[3.5rem] md:h-[3rem] lg:h-[4.5rem]`}
          />
        ))}
      </div>
    </div>
  )
}