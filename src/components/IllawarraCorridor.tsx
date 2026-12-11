import { useState, useRef } from 'react'
import { motion } from 'motion/react'
import { Compass, CheckCircle2 } from 'lucide-react'
import { gsap, useGSAP } from '../lib/gsap'
import { ILLAWARRA_ZONES } from '../data/jptData'

const EXECUTION_STEPS = [
  {
    step: '01',
    title: 'Site Inspection & Laser Measure',
    detail:
      'On-site assessment across Illawarra & South Coast: substrate evaluation, fall calculations, waste positioning, and transparent scope itemisation.',
  },
  {
    step: '02',
    title: 'Membrane, Bond-Breaker & Screeding',
    detail:
      'Full AS 3740 wet-area preparation, multi-coat elastomeric waterproofing, perimeter flashing, and hand-compacted falls toward drains.',
  },
  {
    step: '03',
    title: 'Precision Lay, Mitre & Final Seal',
    detail:
      'Rectified large-format or stone installation with mechanical levelling clips, clean grout lines, colour-matched silicone, and walkthrough handover.',
  },
]

export function IllawarraCorridor() {
  const [selectedIdx, setSelectedIdx] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return

      gsap.fromTo(
        '.corridor-reveal',
        { y: 24, opacity: 0.1 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      )

      gsap.fromTo(
        '.corridor-laser-rail',
        { scaleY: 0, transformOrigin: 'top center' },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.corridor-workflow-box',
            start: 'top 80%',
            end: 'bottom 45%',
            scrub: true,
          },
        }
      )
    },
    { scope: sectionRef }
  )

  const currentZone = ILLAWARRA_ZONES[selectedIdx]

  return (
    <section
      id="illawarra"
      ref={sectionRef}
      className="relative bg-[#0b0c0e] text-[#f2efe9] border-t border-[#f2efe9]/12 py-24 lg:py-32"
    >
      <div className="grout-grid-dark pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="corridor-reveal grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: South Coast Corridor Selector */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] uppercase text-[#c89b62]">
              <Compass className="h-3.5 w-3.5" />
              <span>05 / Regional Coverage</span>
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em]">
              Illawarra to South Coast
            </h2>
            <p className="mt-4 max-w-xl font-sans text-base leading-relaxed text-[#a9a49a]">
              Serving homeowners, builders, and renovators across the coastal
              escarpment, Lake Illawarra, and surrounding corridors.
            </p>

            <div className="mt-8 divide-y divide-[#f2efe9]/10 border-y border-[#f2efe9]/12">
              {ILLAWARRA_ZONES.map((zone, idx) => {
                const active = idx === selectedIdx
                return (
                  <button
                    key={zone.name}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    className={`flex w-full items-center justify-between gap-4 py-4 px-3 text-left transition-colors cursor-pointer ${
                      active ? 'bg-[#14161a] text-[#f2efe9]' : 'text-[#a9a49a] hover:text-[#f2efe9]'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`h-2 w-2 transition-colors ${
                          active ? 'bg-[#c89b62]' : 'bg-[#f2efe9]/25'
                        }`}
                      />
                      <span className="font-display text-lg font-semibold">
                        {zone.name}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-[#c89b62]">
                      NSW {zone.postcode}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Right: Live Zone Dossier + 3-Step Execution */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <motion.div
              key={currentZone.name}
              initial={{ opacity: 0.4, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="border border-[#c89b62]/35 bg-[#14161a] p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f2efe9]/10 pb-4">
                <span className="font-mono text-xs tracking-[0.14em] uppercase text-[#c89b62]">
                  Active Service Zone · {currentZone.postcode}
                </span>
                <span className="font-mono text-[11px] text-[#a9a49a]">
                  {currentZone.coordinates}
                </span>
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-[#f2efe9]">
                {currentZone.focus}
              </h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-[#a9a49a]">
                {currentZone.notes}
              </p>
            </motion.div>

            <div className="corridor-workflow-box relative border border-[#f2efe9]/12 bg-[#0b0c0e] p-6 sm:p-8">
              <span className="font-mono text-xs tracking-[0.14em] uppercase text-[#a9a49a]">
                Site Workflow
              </span>
              <div className="relative mt-5 space-y-5 pl-2">
                <div
                  aria-hidden="true"
                  className="corridor-laser-rail absolute top-2 bottom-2 left-[21px] w-px bg-[#c89b62]/65"
                />
                {EXECUTION_STEPS.map((st) => (
                  <div key={st.step} className="relative flex items-start gap-4">
                    <span className="relative z-10 mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border border-[#c89b62]/55 bg-[#0b0c0e] font-mono text-[11px] text-[#c89b62]">
                      {st.step}
                    </span>
                    <div>
                      <h4 className="font-display text-base font-semibold text-[#f2efe9] flex items-center gap-2">
                        <span>{st.title}</span>
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#c89b62]/80" />
                      </h4>
                      <p className="mt-1 font-sans text-sm leading-relaxed text-[#a9a49a]">
                        {st.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
