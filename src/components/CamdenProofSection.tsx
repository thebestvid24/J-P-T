import { useState, useRef } from 'react'
import { motion } from 'motion/react'
import { Droplets, MoveHorizontal, Layers } from 'lucide-react'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap'
import { WATERPROOFING_LAYERS } from '../data/jptData'

export function CamdenProofSection() {
  const [splitPercent, setSplitPercent] = useState(50)
  const userInteractedRef = useRef(false)
  const [activeLayer, setActiveLayer] = useState(0)
  const sliderRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return

      gsap.fromTo(
        '.camden-reveal',
        { y: 26, opacity: 0.15 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      )

      gsap.fromTo(
        '.camden-slider-frame',
        { clipPath: 'inset(12% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.0,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.camden-slider-frame',
            start: 'top 85%',
            once: true,
          },
        }
      )

      // Continuous Scroll-Scrubbed Laser Scan across Camden floor (until user drags manually)
      ScrollTrigger.create({
        trigger: '.camden-slider-frame',
        start: 'top 82%',
        end: 'bottom 22%',
        scrub: true,
        onUpdate: (self) => {
          if (userInteractedRef.current) return
          const pct = Math.round(22 + self.progress * 56)
          setSplitPercent(pct)
        },
      })
    },
    { scope: sectionRef }
  )

  const updateFromClientX = (clientX: number) => {
    if (!sliderRef.current) return
    userInteractedRef.current = true
    const rect = sliderRef.current.getBoundingClientRect()
    const pct = ((clientX - rect.left) / rect.width) * 100
    setSplitPercent(Math.max(8, Math.min(92, Math.round(pct))))
  }

  return (
    <section
      id="waterproofing"
      ref={sectionRef}
      className="relative bg-[#14161a] text-[#f2efe9] border-t border-[#f2efe9]/12 py-24 lg:py-32"
    >
      <div className="grout-grid-dark pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="camden-reveal mb-12 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] uppercase text-[#1e7bc4]">
              <Droplets className="h-3.5 w-3.5" />
              <span>03 / Wet-Area Engineering · Camden Field Proof</span>
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em]">
              From Blue Membrane &amp; Screed to Rectified Stone
            </h2>
            <p className="mt-4 font-sans text-base leading-relaxed text-[#a9a49a]">
              Great tiling never hides poor prep. Scroll or drag the laser line
              across this real Camden bathroom project to inspect J P T’s
              waterproofing membrane and graded screed beneath the finished
              porcelain floor.
            </p>
          </div>
          <div className="border border-[#f2efe9]/15 bg-[#0b0c0e] px-4 py-3 font-mono text-xs text-[#f2efe9]/90">
            <span className="text-[#1e7bc4]">AS 3740</span> · Verified Field Sequence
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left: Interactive Camden Before/After Slider */}
          <div className="camden-reveal lg:col-span-7">
            <div
              ref={sliderRef}
              data-cursor="DRAG"
              onPointerDown={(e) => {
                ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
                updateFromClientX(e.clientX)
              }}
              onPointerMove={(e) => {
                if (e.buttons === 1 || e.pointerType === 'touch') {
                  updateFromClientX(e.clientX)
                }
              }}
              className="camden-slider-frame relative aspect-[4/3] w-full overflow-hidden border border-[#f2efe9]/20 bg-[#0b0c0e] select-none touch-pan-y cursor-ew-resize"
            >
              {/* Base Image: Finished Floor Down at Camden */}
              <img
                src="/images/ig/project-7.jpg"
                alt="Floor down at Camden — rectified porcelain slabs with levelling clips"
                className="h-full w-full object-cover object-center pointer-events-none"
                draggable={false}
              />

              {/* Clipped Overlay: Camden Screed & Blue Waterproofing */}
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
              >
                <img
                  src="/images/ig/project-6.jpg"
                  alt="Camden screed and blue elastomeric waterproofing membrane prior to tiling"
                  className="h-full w-full object-cover object-center"
                  draggable={false}
                />
              </div>

              {/* Laser Divider */}
              <div
                className="pointer-events-none absolute inset-y-0 z-20 w-[2px] bg-[#c89b62] shadow-[0_0_16px_rgba(200,155,98,0.8)]"
                style={{ left: `${splitPercent}%` }}
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-[#c89b62] bg-[#0b0c0e]/95 text-[#c89b62]">
                  <MoveHorizontal className="h-4 w-4" />
                </div>
              </div>

              {/* Corner Labels */}
              <div className="pointer-events-none absolute top-3 left-3 sm:top-4 sm:left-4 z-10 border border-[#1e7bc4]/60 bg-[#0b0c0e]/85 px-2.5 py-1 sm:px-3 sm:py-1.5 font-mono text-[10px] sm:text-[11px] tracking-[0.12em] uppercase text-[#f2efe9] backdrop-blur-sm">
                Phase 1<span className="hidden sm:inline"> · Membrane &amp; Screed</span>
              </div>
              <div className="pointer-events-none absolute top-3 right-3 sm:top-4 sm:right-4 z-10 border border-[#c89b62]/60 bg-[#0b0c0e]/85 px-2.5 py-1 sm:px-3 sm:py-1.5 font-mono text-[10px] sm:text-[11px] tracking-[0.12em] uppercase text-[#c89b62] backdrop-blur-sm">
                Phase 2<span className="hidden sm:inline"> · Floor Laid</span>
              </div>
            </div>

            {/* Accessible Keyboard Range Control */}
            <div className="mt-4 flex items-center justify-between gap-4 border border-[#f2efe9]/12 bg-[#0b0c0e] px-4 py-3">
              <label
                htmlFor="camden-split-range"
                className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#a9a49a]"
              >
                Inspect Transition ({splitPercent}%)
              </label>
              <input
                id="camden-split-range"
                type="range"
                min={8}
                max={92}
                value={splitPercent}
                onChange={(e) => {
                  userInteractedRef.current = true
                  setSplitPercent(Number(e.target.value))
                }}
                className="w-48 sm:w-64 accent-[#c89b62] cursor-pointer"
              />
            </div>
          </div>

          {/* Right: 4-Layer Wet-Area Cross Section Interactive Stack */}
          <div className="camden-reveal lg:col-span-5">
            <div className="border border-[#f2efe9]/15 bg-[#0b0c0e] p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-[#f2efe9]/12 pb-4">
                <div className="flex items-center gap-2.5">
                  <Layers className="h-4 w-4 text-[#1e7bc4]" />
                  <h3 className="font-display text-lg font-semibold text-[#f2efe9]">
                    4-Layer Wet-Area System
                  </h3>
                </div>
                <span className="font-mono text-[11px] text-[#a9a49a]">
                  Tap layer to inspect
                </span>
              </div>

              <div className="mt-6 space-y-3">
                {WATERPROOFING_LAYERS.map((layer, idx) => {
                  const selected = idx === activeLayer
                  return (
                    <motion.button
                      key={layer.id}
                      type="button"
                      onClick={() => setActiveLayer(idx)}
                      animate={{
                        x: selected ? 6 : 0,
                        borderColor: selected ? layer.accent : 'rgba(242,239,233,0.12)',
                      }}
                      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                      className="w-full text-left border bg-[#14161a]/75 p-4 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span
                            className="inline-block h-3 w-3 shrink-0"
                            style={{ backgroundColor: layer.accent }}
                          />
                          <span className="font-display text-base font-semibold text-[#f2efe9]">
                            {layer.name}
                          </span>
                        </div>
                        <span className="font-mono text-xs text-[#a9a49a]">
                          {layer.step}
                        </span>
                      </div>

                      <p className="mt-1.5 font-mono text-[11px] tracking-wide text-[#c89b62]">
                        {layer.spec}
                      </p>

                      {selected && (
                        <motion.p
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-3 border-t border-[#f2efe9]/10 pt-3 font-sans text-sm leading-relaxed text-[#a9a49a]"
                        >
                          {layer.detail}
                        </motion.p>
                      )}
                    </motion.button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
