import { useEffect, useRef, useState } from 'react'
import { gsap } from '../lib/gsap'

export function MagneticCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState<string | null>(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reduced) return

    setEnabled(true)
    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2, cx: window.innerWidth / 2, cy: window.innerHeight / 2 }

    const onMove = (e: MouseEvent) => {
      pos.x = e.clientX
      pos.y = e.clientY

      const target = (e.target as HTMLElement | null)?.closest('[data-cursor]') as HTMLElement | null
      setLabel(target?.dataset.cursor || null)
    }

    const tick = () => {
      pos.cx += (pos.x - pos.cx) * 0.16
      pos.cy += (pos.y - pos.cy) * 0.16
      if (cursorRef.current) {
        gsap.set(cursorRef.current, { x: pos.cx, y: pos.cy })
      }
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    gsap.ticker.add(tick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      gsap.ticker.remove(tick)
    }
  }, [])

  if (!enabled) return null

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[9999] -translate-x-1/2 -translate-y-1/2 hidden lg:flex items-center justify-center"
    >
      <div
        className={`flex items-center justify-center rounded-full border transition-all duration-200 ${
          label
            ? 'h-16 w-16 border-[#c89b62] bg-[#0b0c0e]/85 text-[#f2efe9] backdrop-blur-sm'
            : 'h-7 w-7 border-[#f2efe9]/40 bg-transparent'
        }`}
      >
        {label ? (
          <span className="font-mono text-[9px] tracking-[0.16em] uppercase text-[#c89b62]">
            {label}
          </span>
        ) : (
          <span className="h-1 w-1 rounded-full bg-[#c89b62]" />
        )}
      </div>
    </div>
  )
}
