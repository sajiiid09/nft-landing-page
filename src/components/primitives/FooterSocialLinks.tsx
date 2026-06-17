import { Mail } from 'lucide-react'
import { GithubIcon, TwitterIcon } from '@/components/primitives/SocialIcons'

const SOCIAL_ITEMS = [
  { label: 'Email', icon: Mail },
  { label: 'Twitter', icon: TwitterIcon },
  { label: 'Github', icon: GithubIcon },
] as const

export function FooterSocialLinks() {
  return (
    <div className="flex items-center gap-2">
      {SOCIAL_ITEMS.map(({ label, icon: Icon }) => (
        <button
          key={label}
          type="button"
          aria-label={label}
          className="rounded-full p-2 text-cream/50 transition-colors hover:bg-white/5 hover:text-neon"
        >
          <Icon size={16} aria-hidden="true" />
        </button>
      ))}
    </div>
  )
}