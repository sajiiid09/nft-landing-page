import { motion } from 'motion/react'
import { NAV_LINKS } from '@/data/nav'
import { FooterSocialLinks } from '@/components/primitives/FooterSocialLinks'
import { EASE_FADE_UP } from '@/lib/motion'

const FOOTER_LINKS = NAV_LINKS.filter((link) =>
  ['Gallery', 'FAQ', 'Contact'].includes(link.label),
)

export function Footer() {
  return (
    <footer className="footer-surface section-fade-top">
      <motion.div
        className="relative z-10 mx-auto flex max-w-[1831px] flex-col gap-6 px-6 py-8 md:flex-row md:items-center md:justify-between md:px-10 md:py-10 lg:px-16"
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: EASE_FADE_UP }}
      >
        <div className="flex flex-col gap-2">
          <a
            href="#hero"
            className="font-grotesk text-sm uppercase text-cream transition-opacity hover:opacity-80"
          >
            Orbis.Nft
          </a>
          <p className="text-xs uppercase text-cream/40">
            © 2026 Orbis.Nft. All rights reserved.
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-grotesk text-xs uppercase text-cream/50 transition-colors hover:text-neon"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <FooterSocialLinks />
      </motion.div>
    </footer>
  )
}