import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { NAV_LINKS } from '@/data/nav'
import { useScrolled } from '@/hooks/useScrolled'
import { EASE_FADE_UP } from '@/lib/motion'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const scrolled = useScrolled()
  const navSurface = scrolled ? 'nav-surface' : 'liquid-glass'
  const navPadding = scrolled ? 'py-[18px]' : 'py-[24px]'

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="mx-auto max-w-[1831px] px-6 pt-5 md:px-10 md:pt-6 lg:px-16">
        <div className="relative flex items-center justify-between">
          <motion.a
            href="#hero"
            className="relative z-10 font-grotesk text-base uppercase text-cream transition-opacity hover:opacity-80"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: EASE_FADE_UP }}
          >
            Orbis.Nft
          </motion.a>

          <motion.nav
            className={`${navSurface} absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 rounded-[28px] px-[52px] transition-all duration-300 lg:flex ${navPadding}`}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE_FADE_UP }}
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 + i * 0.04, duration: 0.4 }}
                className="nav-link font-grotesk text-[13px] uppercase"
              >
                {link.label}
              </motion.a>
            ))}
          </motion.nav>

          <motion.button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className={`${navSurface} relative z-10 flex h-11 w-11 items-center justify-center rounded-[1rem] text-cream transition-colors hover:bg-white/5 lg:hidden`}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: EASE_FADE_UP }}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </motion.button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="liquid-glass-strong absolute left-6 right-6 top-full z-50 mt-3 flex flex-col gap-1 rounded-2xl p-4 lg:hidden"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-grotesk rounded-lg px-3 py-2.5 text-[13px] uppercase text-cream/70 transition-colors hover:bg-white/5 hover:text-neon"
                >
                  {link.label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}