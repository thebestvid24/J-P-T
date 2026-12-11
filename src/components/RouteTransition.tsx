import { useEffect, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { useLenis } from 'lenis/react'
import { motion, AnimatePresence } from 'motion/react'
import { ScrollTrigger } from '../lib/gsap'

export function RouteTransition({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  const lenis = useLenis()

  useEffect(() => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo(0, 0)
    }

    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh()
    }, 120)

    return () => window.clearTimeout(timer)
  }, [pathname, lenis])

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0.92, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0.92, y: -6 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
