import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import { Phone, Menu, X, ArrowUpRight } from 'lucide-react'
import { JPT_BRAND } from '../data/jptData'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Disciplines', to: '/disciplines' },
  { label: 'Waterproofing', to: '/waterproofing' },
  { label: 'Realisations', to: '/realisations' },
  { label: 'Illawarra', to: '/illawarra' },
]

export function Navbar() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || pathname !== '/'
            ? 'bg-[#0b0c0e]/90 backdrop-blur-md border-b border-[#f2efe9]/10 py-3'
            : 'bg-gradient-to-b from-[#0b0c0e]/80 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link
            to="/"
            className="group flex shrink-0 items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c89b62]"
          >
            <img
              src={JPT_BRAND.profileLogo}
              alt="J P T Tiling Illawarra emblem"
              className="h-10 w-10 shrink-0 rounded-full border border-[#f2efe9]/25 object-cover"
            />
            <div className="flex flex-col whitespace-nowrap">
              <span className="font-display text-base font-bold tracking-[0.14em] text-[#f2efe9]">
                J P T
              </span>
              <span className="hidden sm:block lg:hidden xl:block font-mono text-[10px] tracking-[0.14em] uppercase text-[#a9a49a]">
                Illawarra · South Coast
              </span>
            </div>
          </Link>

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-5 xl:gap-8">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.to
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative whitespace-nowrap py-1 font-sans text-[11px] xl:text-xs font-medium tracking-[0.1em] xl:tracking-[0.12em] uppercase transition-colors ${
                    active ? 'text-[#c89b62]' : 'text-[#f2efe9]/80 hover:text-[#c89b62]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-line"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#c89b62]"
                    />
                  )}
                </Link>
              )
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5 xl:gap-3">
            <a
              href={JPT_BRAND.phoneHref}
              data-cursor="CALL"
              className="hidden sm:inline-flex shrink-0 whitespace-nowrap items-center gap-2 border border-[#f2efe9]/20 bg-[#14161a]/80 px-3 xl:px-4 py-2.5 font-mono text-xs tracking-wider text-[#f2efe9] transition-colors hover:border-[#c89b62] hover:text-[#c89b62]"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-[#c89b62]" />
              <span>{JPT_BRAND.phoneDisplay}</span>
            </a>

            <Link
              to="/quote"
              data-cursor="QUOTE"
              className="hidden md:inline-flex shrink-0 whitespace-nowrap items-center gap-2 bg-[#c89b62] px-4 xl:px-5 py-2.5 font-sans text-xs font-semibold tracking-[0.08em] uppercase text-[#0b0c0e] transition-colors hover:bg-[#d8ae78]"
            >
              <span>Free Quote</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </Link>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center border border-[#f2efe9]/20 bg-[#14161a]/90 text-[#f2efe9] cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0b0c0e] px-6 pt-28 pb-10 lg:hidden overflow-y-auto"
          >
            <div className="flex flex-col gap-1 border-t border-[#f2efe9]/12 pt-4">
              {[...NAV_LINKS, { label: 'Free Quote', to: '/quote' }].map((item, idx) => {
                const active = pathname === item.to
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-baseline justify-between border-b border-[#f2efe9]/10 py-4 font-display text-2xl sm:text-3xl font-semibold ${
                      active ? 'text-[#c89b62]' : 'text-[#f2efe9]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-[#c89b62]">0{idx + 1}</span>
                  </Link>
                )
              })}
            </div>

            <div className="mt-6 space-y-4">
              <a
                href={JPT_BRAND.phoneHref}
                className="flex w-full items-center justify-center gap-3 bg-[#c89b62] py-4 font-mono text-sm font-medium tracking-wider text-[#0b0c0e]"
              >
                <Phone className="h-4 w-4" />
                <span>Call {JPT_BRAND.phoneDisplay}</span>
              </a>
              <p className="text-center font-mono text-xs tracking-widest uppercase text-[#a9a49a]">
                Illawarra & South Coast · @jpt_tilingillawarra
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
