import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap'
import { DISCIPLINE_ACTS } from '../data/jptData'

const MANIFESTO_WORDS =
  'Every enduring bathroom, coastal patio, and living floor begins beneath the tile — in compliant waterproofing, laser-graded screeds, and joints aligned to the millimetre.'.split(
    ' '
  )

export function PinnedDisciplines() {
  const sectionRef = useRef<HTMLElement>(null)
  const manifestoRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return

      // Word-by-word scrubbed illumination across ALL viewports (desktop + mobile)
      gsap.fromTo(
        '.manifesto-word',
        { opacity: 0.22 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: manifestoRef.current,
            start: 'top 82%',
            end: 'bottom 45%',
            scrub: true,
          },
        }
      )

      const mm = gsap.matchMedia()

      // Desktop scroll-linked act switcher
      mm.add('(min-width: 1024px)', () => {
        DISCIPLINE_ACTS.forEach((act, idx) => {
          ScrollTrigger.create({
            trigger: `#discipline-act-${act.id}`,
            start: 'top 52%',
            end: 'bottom 48%',
            onEnter: () => setActiveIndex(idx),
            onEnterBack: () => setActiveIndex(idx),
          })
        })
      })

      // Mobile & Tablet: sticky top cinema plate + scrubbed card entrance + active scene switch
      mm.add('(max-width: 1023px)', () => {
        DISCIPLINE_ACTS.forEach((act, idx) => {
          const el = `#discipline-act-${act.id}`

          gsap.fromTo(
            el,
            { y: 28, scale: 0.96, opacity: 0.45 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top 92%',
                end: 'top 58%',
                scrub: true,
              },
            }
          )

          ScrollTrigger.create({
            trigger: el,
            start: 'top 65%',
            end: 'bottom 45%',
            onEnter: () => setActiveIndex(idx),
            onEnterBack: () => setActiveIndex(idx),
          })
        })
      })

      return () => mm.revert()
    },
    { scope: sectionRef }
  )

  const activeAct = DISCIPLINE_ACTS[activeIndex]

  return (
    <section
      id="disciplines"
      ref={sectionRef}
      className="relative bg-[#0b0c0e] text-[#f2efe9] border-t border-[#f2efe9]/10"
    >
      <div className="grout-grid-dark pointer-events-none absolute inset-0" />

      {/* Act 0: Scroll-Scrubbed Architectural Manifesto */}
      <div
        ref={manifestoRef}
        className="relative z-10 mx-auto max-w-[1440px] px-5 pt-24 pb-16 sm:px-8 lg:px-12 lg:pt-32 lg:pb-24"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <span className="font-mono text-xs tracking-[0.16em] uppercase text-[#c89b62]">
              02 / Craft Thesis
            </span>
          </div>
          <div className="lg:col-span-9">
            <p className="font-display text-2xl sm:text-4xl lg:text-[2.85rem] font-semibold leading-[1.15] tracking-[-0.025em] text-[#f2efe9]">
              {MANIFESTO_WORDS.map((word, idx) => (
                <span key={idx} className="manifesto-word inline-block mr-[0.26em]">
                  {word}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>

      {/* Pinned / Sticky 4-Act Split Showcase (Cinema Plate sticky on BOTH Mobile & Desktop) */}
      <div className="relative z-10 mx-auto max-w-[1440px] border-t border-[#f2efe9]/12 px-5 py-14 sm:px-8 lg:px-12 lg:py-24">
        <div className="mb-8 lg:mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs tracking-[0.16em] uppercase text-[#a9a49a]">
              Core Disciplines
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em]">
              Built for Coastal Permanence
            </h2>
          </div>
          <span className="font-mono text-xs tracking-[0.14em] uppercase text-[#c89b62]">
            {activeAct.code} · {String(activeIndex + 1).padStart(2, '0')} / 04
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12">
          {/* Chapters (Scroll below sticky cinema frame on mobile, left column on desktop) */}
          <div className="order-2 lg:order-1 space-y-4 lg:col-span-5 lg:space-y-8">
            {DISCIPLINE_ACTS.map((act, idx) => {
              const isActive = idx === activeIndex
              return (
                <button
                  key={act.id}
                  id={`discipline-act-${act.id}`}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left border transition-colors duration-300 p-5 sm:p-8 cursor-pointer lg:min-h-[260px] flex flex-col justify-between ${
                    isActive
                      ? 'border-[#c89b62]/70 bg-[#14161a]'
                      : 'border-[#f2efe9]/10 bg-[#0b0c0e]/70 hover:border-[#f2efe9]/28'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={`font-mono text-xs tracking-[0.16em] uppercase ${
                          isActive ? 'text-[#c89b62]' : 'text-[#a9a49a]'
                        }`}
                      >
                        {act.code}
                      </span>
                      <ArrowUpRight
                        className={`h-4 w-4 transition-transform ${
                          isActive ? 'text-[#c89b62] translate-x-0.5 -translate-y-0.5' : 'text-[#a9a49a]'
                        }`}
                      />
                    </div>

                    <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#f2efe9]">
                      {act.title}
                    </h3>
                    <p className="mt-1.5 font-sans text-sm font-medium text-[#c89b62]/90">
                      {act.subtitle}
                    </p>
                    <p className="mt-3 sm:mt-4 font-sans text-sm leading-relaxed text-[#a9a49a]">
                      {act.description}
                    </p>
                  </div>

                  <div className="mt-5 sm:mt-6 flex flex-wrap gap-2 pt-4 border-t border-[#f2efe9]/10">
                    {act.specs.map((spec) => (
                      <span
                        key={spec}
                        className="border border-[#f2efe9]/14 bg-[#0b0c0e] px-2.5 py-1 font-mono text-[11px] text-[#f2efe9]/85"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </button>
              )
            })}
          </div>

          {/* Sticky Cinema Plate (Top sticky viewport on Mobile, Right sticky on Desktop) */}
          <div className="order-1 lg:order-2 lg:col-span-7 sticky top-[66px] z-20 bg-[#0b0c0e] pb-3 lg:static lg:bg-transparent lg:pb-0">
            <div className="lg:sticky lg:top-28">
              <div className="discipline-cinema-plate relative aspect-[16/10] sm:aspect-[16/11] w-full overflow-hidden border border-[#f2efe9]/15 bg-[#14161a] shadow-[0_12px_30px_rgba(11,12,14,0.85)] lg:shadow-none">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeAct.id}
                    initial={{ opacity: 0.35, clipPath: 'inset(8% 0% 0% 0%)', scale: 1.04 }}
                    animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                  >
                    <img
                      src={activeAct.image}
                      alt={activeAct.title}
                      className="h-full w-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c0e]/92 via-transparent to-transparent" />
                  </motion.div>
                </AnimatePresence>

                {/* Caption Plate */}
                <div className="absolute inset-x-0 bottom-0 z-10 flex flex-wrap items-end justify-between gap-3 p-4 sm:p-8">
                  <div>
                    <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#c89b62]">
                      {activeAct.code}
                    </span>
                    <p className="mt-0.5 font-display text-sm sm:text-xl font-semibold text-[#f2efe9] line-clamp-1">
                      {activeAct.imageLabel}
                    </p>
                  </div>
                  <div className="flex gap-1.5">
                    {DISCIPLINE_ACTS.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        aria-label={`View ${item.title}`}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-1.5 transition-all cursor-pointer ${
                          idx === activeIndex ? 'w-8 bg-[#c89b62]' : 'w-3 bg-[#f2efe9]/30 hover:bg-[#f2efe9]/60'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
